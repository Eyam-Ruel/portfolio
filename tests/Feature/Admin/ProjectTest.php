<?php

namespace Tests\Feature\Admin;

use App\Models\Project;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ProjectTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');
        $this->actingAsAdmin();
    }

    /**
     * @return array<string, mixed>
     */
    private function validData(array $overrides = []): array
    {
        return [
            'title' => 'Mon Projet',
            'slug' => '',
            'summary' => 'Un résumé.',
            'url' => 'https://example.com',
            'started_on' => '2026-01',
            'ended_on' => '2026-03',
            'is_featured' => false,
            'is_visible' => true,
            'stack' => ['React', 'Laravel'],
            'skills' => ['Travail d\'équipe'],
            'image_alt' => '',
            ...$overrides,
        ];
    }

    public function test_project_is_created_with_a_generated_slug_and_its_relations(): void
    {
        $this->post('/admin/projects', $this->validData())->assertRedirect('/admin/projects');

        $project = Project::sole();
        $this->assertSame('mon-projet', $project->slug);
        $this->assertSame('2026-01-01', $project->started_on->toDateString());
        $this->assertSame(['React', 'Laravel'], $project->technologies->pluck('name')->all());
        $this->assertSame(['Travail d\'équipe'], $project->skills->pluck('label')->all());
        $this->assertNull($project->image_path);
    }

    public function test_uploaded_image_is_converted_to_webp_and_resized(): void
    {
        $this->post('/admin/projects', $this->validData([
            'image' => UploadedFile::fake()->image('capture.png', 2400, 1200),
            'image_alt' => 'Capture du projet',
        ]))->assertRedirect();

        $project = Project::sole();
        $this->assertStringEndsWith('.webp', $project->image_path);
        $this->assertSame([1600, 800], [$project->image_width, $project->image_height]);
        $this->assertSame('Capture du projet', $project->image_alt);
        Storage::disk('public')->assertExists($project->image_path);
    }

    public function test_image_requires_a_description(): void
    {
        $this->post('/admin/projects', $this->validData(['image' => UploadedFile::fake()->image('capture.png')]))
            ->assertSessionHasErrors('image_alt');

        $this->assertDatabaseEmpty('projects');
        $this->assertSame([], Storage::disk('public')->allFiles());
    }

    public function test_replacing_or_removing_the_image_deletes_the_old_file(): void
    {
        $this->post('/admin/projects', $this->validData([
            'image' => UploadedFile::fake()->image('a.png', 400, 300),
            'image_alt' => 'A',
        ]));
        $project = Project::sole();
        $firstImage = $project->image_path;

        $this->put("/admin/projects/{$project->id}", $this->validData([
            'image' => UploadedFile::fake()->image('b.png', 400, 300),
            'image_alt' => 'B',
        ]))->assertRedirect();
        $secondImage = $project->fresh()->image_path;
        Storage::disk('public')->assertMissing($firstImage);
        Storage::disk('public')->assertExists($secondImage);

        $this->put("/admin/projects/{$project->id}", $this->validData(['remove_image' => true]))->assertRedirect();
        Storage::disk('public')->assertMissing($secondImage);
        $this->assertNull($project->fresh()->image_path);
        $this->assertNull($project->fresh()->image_alt);
    }

    public function test_only_one_project_can_be_featured(): void
    {
        $previous = Project::factory()->featured()->create();

        $this->post('/admin/projects', $this->validData(['is_featured' => true]))->assertRedirect();

        $this->assertFalse($previous->fresh()->is_featured);
        $this->assertSame(1, Project::where('is_featured', true)->count());
    }

    public function test_project_validation(): void
    {
        Project::factory()->create(['slug' => 'pris']);

        $this->post('/admin/projects', $this->validData([
            'slug' => 'pris',
            'url' => 'javascript:alert(1)',
            'started_on' => '2026-05',
            'ended_on' => '2026-01',
            'stack' => ['React', 'react'],
            'image' => UploadedFile::fake()->create('script.svg', 10, 'image/svg+xml'),
        ]))->assertSessionHasErrors(['slug', 'url', 'ended_on', 'stack.1', 'image']);
    }

    public function test_deleting_a_project_deletes_its_image_and_relations(): void
    {
        $this->post('/admin/projects', $this->validData([
            'image' => UploadedFile::fake()->image('a.png'),
            'image_alt' => 'A',
        ]));
        $project = Project::sole();

        $this->delete("/admin/projects/{$project->id}")->assertRedirect('/admin/projects');

        $this->assertModelMissing($project);
        Storage::disk('public')->assertMissing($project->image_path);
        $this->assertDatabaseEmpty('project_technology');
        $this->assertDatabaseEmpty('project_skills');
    }

    public function test_edit_page_receives_stack_and_skills(): void
    {
        $project = Project::factory()->create();
        $project->syncTechnologies(['Vue']);

        $this->get("/admin/projects/{$project->id}/edit")->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Projects/Form')
            ->where('project.technologies.0.name', 'Vue')
            ->has('project.skills', 0));
    }
}
