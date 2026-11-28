<?php

namespace Tests\Feature;

use App\Enums\SkillIllustration;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Skill;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Tests\TestCase;

class DatabaseSeederTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');
        config(['auth.admin.email' => 'admin@example.com', 'auth.admin.password' => 'secret-password']);
    }

    public function test_it_imports_the_site_content(): void
    {
        $this->seed(DatabaseSeeder::class);

        $profile = Profile::current();
        $this->assertSame('Eyam RUEL', $profile->name);
        $this->assertCount(2, $profile->bio);
        Storage::disk('public')->assertExists($profile->cv_path);

        $this->assertSame(
            ['jump-city', 'myportfolio', 'bac-a-sable', 'greenify'],
            Project::published()->pluck('slug')->all(),
        );

        $project = Project::where('slug', 'myportfolio')->firstOrFail();
        $this->assertSame(['Symfony 7', 'Tailwind'], $project->technologies->pluck('name')->all());
        $this->assertSame('2026-04', $project->started_on->format('Y-m'));
        $this->assertNull($project->image_path);

        Storage::disk('public')->assertExists('projects/jumpcity.webp');
        $this->assertSame(SkillIllustration::DevOps, Skill::where('name', 'Git')->firstOrFail()->group->illustration);
    }

    public function test_it_creates_the_admin_from_the_environment(): void
    {
        $this->seed(DatabaseSeeder::class);

        $admin = User::where('email', 'admin@example.com')->firstOrFail();
        $this->assertTrue($admin->is_admin);
    }

    public function test_it_refuses_to_create_an_admin_without_password(): void
    {
        config(['auth.admin.password' => null]);

        $this->expectException(RuntimeException::class);

        $this->seed(DatabaseSeeder::class);
    }

    public function test_seeding_twice_does_not_duplicate_content(): void
    {
        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertDatabaseCount('users', 1);
        $this->assertDatabaseCount('profiles', 1);
        $this->assertDatabaseCount('projects', 4);
        $this->assertDatabaseCount('skills', 18);
        $this->assertDatabaseCount('technologies', 6);
        $this->assertDatabaseCount('project_skills', 4);
    }
}
