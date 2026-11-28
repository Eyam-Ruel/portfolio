<?php

namespace Tests\Feature\Admin;

use App\Models\EducationEntry;
use App\Models\Expertise;
use App\Models\SocialLink;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/**
 * CRUD et ordre d'affichage des listes simples : liens, parcours et expertise.
 */
class SimpleResourcesTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->actingAsAdmin();
    }

    public function test_social_links_crud(): void
    {
        $data = ['platform' => 'github', 'label' => 'GitHub', 'handle' => 'eyam', 'url' => 'https://github.com/eyam'];

        $this->post('/admin/social-links', $data)->assertRedirect('/admin/social-links');
        $link = SocialLink::sole();

        $this->put("/admin/social-links/{$link->id}", [...$data, 'handle' => 'Eyam-Ruel'])->assertRedirect('/admin/social-links');
        $this->assertSame('Eyam-Ruel', $link->fresh()->handle);

        $this->delete("/admin/social-links/{$link->id}")->assertRedirect('/admin/social-links');
        $this->assertModelMissing($link);
    }

    public function test_social_links_reject_dangerous_urls_and_duplicate_platforms(): void
    {
        SocialLink::factory()->create(['platform' => 'github']);

        $this->post('/admin/social-links', ['platform' => 'github', 'label' => 'X', 'handle' => 'x', 'url' => 'javascript:alert(1)'])
            ->assertSessionHasErrors(['platform', 'url']);

        $this->post('/admin/social-links', ['platform' => 'myspace', 'label' => 'X', 'handle' => 'x', 'url' => 'https://example.com'])
            ->assertSessionHasErrors('platform');
    }

    public function test_education_entries_crud(): void
    {
        $data = ['period' => '2024', 'title' => 'BUT MMI', 'place' => 'IUT de Bobigny', 'detail' => null];

        $this->post('/admin/education-entries', $data)->assertRedirect('/admin/education-entries');
        $entry = EducationEntry::sole();

        $this->put("/admin/education-entries/{$entry->id}", [...$data, 'title' => 'BUT MMI 3'])->assertRedirect();
        $this->assertSame('BUT MMI 3', $entry->fresh()->title);

        $this->post('/admin/education-entries', [...$data, 'title' => ''])->assertSessionHasErrors('title');

        $this->delete("/admin/education-entries/{$entry->id}")->assertRedirect();
        $this->assertModelMissing($entry);
    }

    public function test_expertises_crud(): void
    {
        $this->post('/admin/expertises', ['label' => 'Bases de données'])->assertRedirect('/admin/expertises');
        $expertise = Expertise::sole();

        $this->put("/admin/expertises/{$expertise->id}", ['label' => 'Architecture'])->assertRedirect();
        $this->assertSame('Architecture', $expertise->fresh()->label);

        $this->delete("/admin/expertises/{$expertise->id}")->assertRedirect();
        $this->assertModelMissing($expertise);
    }

    public function test_new_items_are_added_at_the_end(): void
    {
        $this->post('/admin/expertises', ['label' => 'Premier']);
        $this->post('/admin/expertises', ['label' => 'Second']);

        $this->assertSame(['Premier', 'Second'], Expertise::ordered()->pluck('label')->all());
    }

    public function test_lists_can_be_reordered(): void
    {
        [$first, $second, $third] = Expertise::factory()->count(3)->sequence(
            ['position' => 0], ['position' => 1], ['position' => 2],
        )->create();

        $this->put('/admin/expertises/order', ['ids' => [$third->id, $first->id, $second->id]])->assertRedirect();

        $this->assertSame([$third->id, $first->id, $second->id], Expertise::ordered()->pluck('id')->all());
    }

    public function test_reorder_rejects_an_incomplete_list_and_unknown_lists(): void
    {
        [$first, $second] = Expertise::factory()->count(2)->create();

        $this->put('/admin/expertises/order', ['ids' => [$first->id]])->assertSessionHasErrors('ids');
        $this->put('/admin/expertises/order', ['ids' => [$first->id, $first->id]])->assertSessionHasErrors('ids.1');
        $this->put('/admin/users/order', ['ids' => [$first->id, $second->id]])->assertNotFound();
    }
}
