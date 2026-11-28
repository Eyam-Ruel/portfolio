<?php

namespace Tests\Feature\Admin;

use App\Models\Skill;
use App\Models\SkillGroup;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SkillGroupTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->actingAsAdmin();
    }

    public function test_group_is_created_with_its_skills_in_order(): void
    {
        $this->post('/admin/skill-groups', [
            'name' => 'Back-end',
            'illustration' => 'back',
            'skills' => ['PHP', ' ', 'Laravel'],
        ])->assertRedirect('/admin/skill-groups');

        $group = SkillGroup::sole();
        $this->assertSame(['PHP', 'Laravel'], $group->skills->pluck('name')->all());
    }

    public function test_updating_a_group_replaces_its_skills(): void
    {
        $group = SkillGroup::factory()->has(Skill::factory()->count(3))->create();

        $this->put("/admin/skill-groups/{$group->id}", [
            'name' => 'Outils',
            'illustration' => 'devops',
            'skills' => ['Git', 'Docker'],
        ])->assertRedirect();

        $this->assertSame(['Git', 'Docker'], $group->fresh()->skills->pluck('name')->all());
        $this->assertDatabaseCount('skills', 2);
    }

    public function test_group_validation(): void
    {
        $this->post('/admin/skill-groups', ['name' => 'X', 'illustration' => 'inconnue', 'skills' => ['PHP', 'php']])
            ->assertSessionHasErrors(['illustration', 'skills.1']);

        $this->post('/admin/skill-groups', ['name' => 'X', 'illustration' => 'front', 'skills' => []])
            ->assertSessionHasErrors('skills');
    }

    public function test_deleting_a_group_deletes_its_skills(): void
    {
        $group = SkillGroup::factory()->has(Skill::factory()->count(2))->create();

        $this->delete("/admin/skill-groups/{$group->id}")->assertRedirect();

        $this->assertDatabaseEmpty('skills');
    }
}
