<?php

namespace Tests\Feature\Site;

use App\Models\EducationEntry;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Skill;
use App\Models\SkillGroup;
use App\Models\SocialLink;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicPagesTest extends TestCase
{
    use RefreshDatabase;

    private Profile $profile;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');
        $this->profile = Profile::factory()->create(['name' => 'Eyam RUEL', 'role' => 'Développeur web Full Stack']);
    }

    public function test_home_page_receives_the_content_from_the_database(): void
    {
        SocialLink::factory()->create(['platform' => 'github', 'url' => 'https://github.com/eyam']);
        EducationEntry::factory()->create(['title' => 'BUT MMI']);
        SkillGroup::factory()->has(Skill::factory()->state(['name' => 'PHP']))->create(['illustration' => 'back']);
        $project = Project::factory()->create(['started_on' => '2026-04-01', 'ended_on' => null]);
        $project->syncTechnologies(['Laravel', 'React']);

        $this->get('/')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->where('site.name', 'Eyam RUEL')
            ->where('site.hasCv', false)
            ->where('links.0.platform', 'github')
            ->where('education.0.title', 'BUT MMI')
            ->where('skillGroups.0.illustration', 'back')
            ->where('skillGroups.0.skills', ['PHP'])
            ->where('projects.0.start', '2026-04')
            ->where('projects.0.end', null)
            ->where('projects.0.stack', ['Laravel', 'React'])
            ->where('projects.0.image', null));
    }

    public function test_hidden_projects_are_not_published_and_the_featured_one_comes_first(): void
    {
        Project::factory()->create(['slug' => 'recent', 'started_on' => '2026-05-01']);
        Project::factory()->featured()->create(['slug' => 'en-avant', 'started_on' => '2024-01-01']);
        Project::factory()->hidden()->create(['slug' => 'brouillon']);

        $this->get('/')->assertInertia(fn (Assert $page) => $page
            ->has('projects', 2)
            ->where('projects.0.slug', 'en-avant')
            ->where('projects.1.slug', 'recent'));
    }

    public function test_project_images_are_exposed_with_their_dimensions(): void
    {
        $this->actingAsAdmin();
        $this->post('/admin/projects', [
            'title' => 'Avec image', 'summary' => 'Résumé.', 'started_on' => '2026-01',
            'is_featured' => false, 'is_visible' => true,
            'image' => UploadedFile::fake()->image('a.png', 800, 450), 'image_alt' => 'Capture',
        ]);

        $this->get('/')->assertInertia(fn (Assert $page) => $page
            ->where('projects.0.image.alt', 'Capture')
            ->where('projects.0.image.width', 800)
            ->where('projects.0.image.height', 450)
            ->where('projects.0.image.url', fn (string $url) => str_starts_with($url, '/storage/projects/')));
    }

    public function test_seo_tags_are_rendered_by_the_server(): void
    {
        $this->profile->update(['tagline' => 'Développeur passionné en recherche d’alternance.']);

        $this->get('/')
            ->assertSee('<title>Eyam RUEL · Développeur web Full Stack</title>', false)
            ->assertSee('<meta name="description" content="Développeur passionné en recherche d’alternance.">', false)
            ->assertSee('<meta property="og:title" content="Eyam RUEL · Développeur web Full Stack">', false)
            ->assertDontSee('noindex');
    }

    public function test_admin_pages_are_not_indexed(): void
    {
        $this->get('/admin/login')->assertSee('<meta name="robots" content="noindex, nofollow">', false);
    }

    public function test_legal_page_is_displayed(): void
    {
        $this->get('/mentions-legales')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('Legal')
            ->where('site.email', $this->profile->email));
    }

    public function test_cv_is_downloaded_with_a_readable_name(): void
    {
        Storage::disk('public')->put('profile/cv.pdf', '%PDF-1.4');
        $this->profile->update(['cv_path' => 'profile/cv.pdf']);

        $this->get('/cv')
            ->assertOk()
            ->assertDownload('CV-eyam-ruel.pdf');
    }

    public function test_cv_returns_404_when_none_is_online(): void
    {
        $this->get('/cv')->assertNotFound();
    }

    public function test_old_static_urls_redirect_permanently(): void
    {
        $this->get('/mentions.html')->assertStatus(301)->assertRedirect('/mentions-legales');
        $this->get('/index.html')->assertStatus(301)->assertRedirect('/');
        $this->get('/cv-eyam-ruel.pdf')->assertStatus(301)->assertRedirect('/cv');
    }

    public function test_security_headers_are_sent(): void
    {
        $this->get('/')
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    }
}
