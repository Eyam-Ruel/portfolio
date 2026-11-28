<?php

namespace Tests\Feature;

use App\Models\Project;
use App\Models\Skill;
use App\Models\SkillGroup;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProjectModelTest extends TestCase
{
    use RefreshDatabase;

    public function test_published_projects_exclude_hidden_ones_and_list_the_featured_one_first(): void
    {
        $recent = Project::factory()->create(['started_on' => '2026-01-01']);
        $featured = Project::factory()->featured()->create(['started_on' => '2024-01-01']);
        Project::factory()->hidden()->create();

        $this->assertSame([$featured->id, $recent->id], Project::published()->pluck('id')->all());
    }

    public function test_sync_technologies_keeps_order_and_reuses_existing_ones(): void
    {
        $first = Project::factory()->create();
        $second = Project::factory()->create();

        $first->syncTechnologies(['React', 'Laravel']);
        $second->syncTechnologies(['laravel', ' ', 'Vue', 'Vue']);

        $this->assertSame(['React', 'Laravel'], $first->technologies()->pluck('name')->all());
        $this->assertSame(['Laravel', 'Vue'], $second->technologies()->pluck('name')->all());
        $this->assertDatabaseCount('technologies', 3);
    }

    public function test_sync_skills_replaces_previous_ones(): void
    {
        $project = Project::factory()->create();

        $project->syncSkills(['Analyse', 'Figma']);
        $project->syncSkills(['Travail d\'équipe']);

        $this->assertSame(['Travail d\'équipe'], $project->skills()->pluck('label')->all());
    }

    public function test_new_items_are_positioned_last_within_their_group(): void
    {
        [$front, $back] = SkillGroup::factory()->count(2)->create();
        Skill::factory()->for($front, 'group')->create(['position' => 5]);

        $this->assertSame(6, Skill::factory()->for($front, 'group')->create()->position);
        $this->assertSame(1, Skill::factory()->for($back, 'group')->create()->position);
    }
}
