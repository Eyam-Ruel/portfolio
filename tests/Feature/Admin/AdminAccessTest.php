<?php

namespace Tests\Feature\Admin;

use App\Models\Profile;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class AdminAccessTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Profile::factory()->create();
    }

    /**
     * @return array<string, array{string}>
     */
    public static function adminPages(): array
    {
        return [
            'tableau de bord' => ['/admin'],
            'profil' => ['/admin/profile'],
            'projets' => ['/admin/projects'],
            'compétences' => ['/admin/skill-groups'],
            'expertise' => ['/admin/expertises'],
            'parcours' => ['/admin/education-entries'],
            'liens' => ['/admin/social-links'],
        ];
    }

    #[DataProvider('adminPages')]
    public function test_guests_are_redirected_to_login(string $url): void
    {
        $this->get($url)->assertRedirect('/admin/login');
    }

    #[DataProvider('adminPages')]
    public function test_non_admin_users_are_forbidden(string $url): void
    {
        $this->actingAs(User::factory()->create());

        $this->get($url)->assertForbidden();
    }

    #[DataProvider('adminPages')]
    public function test_admins_can_open_every_page(string $url): void
    {
        $this->actingAsAdmin();

        $this->get($url)->assertOk();
    }

    public function test_non_admin_users_cannot_write(): void
    {
        $this->actingAs(User::factory()->create());

        $this->post('/admin/expertises', ['label' => 'Piratage'])->assertForbidden();
        $this->assertDatabaseMissing('expertises', ['label' => 'Piratage']);
    }

    public function test_dashboard_shows_content_counts(): void
    {
        $this->actingAsAdmin();

        $this->get('/admin')->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Dashboard')
            ->has('counts', 8)
            ->where('counts.projects', 0));
    }

    public function test_errors_render_the_error_page_in_production(): void
    {
        config(['app.debug' => false]);
        $this->actingAs(User::factory()->create());

        $this->get('/admin')->assertForbidden()->assertInertia(fn (Assert $page) => $page
            ->component('Error')
            ->where('status', 403));
    }
}
