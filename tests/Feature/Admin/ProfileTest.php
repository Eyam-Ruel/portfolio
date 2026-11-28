<?php

namespace Tests\Feature\Admin;

use App\Models\Profile;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ProfileTest extends TestCase
{
    use RefreshDatabase;

    private Profile $profile;

    protected function setUp(): void
    {
        parent::setUp();

        Storage::fake('public');
        $this->profile = Profile::factory()->create();
        $this->actingAsAdmin();
    }

    /**
     * @return array<string, mixed>
     */
    private function validData(array $overrides = []): array
    {
        return [
            'name' => 'Eyam RUEL',
            'role' => 'Développeur Full Stack',
            'school' => 'BUT MMI',
            'availability' => 'Disponible',
            'email' => 'contact@example.com',
            'tagline' => 'Une accroche.',
            'bio' => ['  Premier paragraphe.  ', '', 'Second paragraphe.'],
            'anecdote' => null,
            'rhythm' => null,
            ...$overrides,
        ];
    }

    public function test_profile_can_be_updated(): void
    {
        $this->put('/admin/profile', $this->validData())->assertRedirect('/admin/profile');

        $profile = $this->profile->fresh();
        $this->assertSame('contact@example.com', $profile->email);
        $this->assertSame(['Premier paragraphe.', 'Second paragraphe.'], $profile->bio);
        $this->assertNull($profile->anecdote);
    }

    public function test_profile_requires_a_valid_email_and_a_bio(): void
    {
        $this->put('/admin/profile', $this->validData(['email' => 'pas-un-email', 'bio' => ['', ' ']]))
            ->assertSessionHasErrors(['email', 'bio']);
    }

    public function test_cv_can_be_uploaded_replaced_and_deleted(): void
    {
        $this->put('/admin/profile/cv', ['cv' => UploadedFile::fake()->create('cv.pdf', 200, 'application/pdf')])
            ->assertRedirect('/admin/profile');
        $firstPath = $this->profile->fresh()->cv_path;
        Storage::disk('public')->assertExists($firstPath);

        $this->travel(1)->seconds();
        $this->put('/admin/profile/cv', ['cv' => UploadedFile::fake()->create('cv.pdf', 200, 'application/pdf')]);
        $secondPath = $this->profile->fresh()->cv_path;
        Storage::disk('public')->assertMissing($firstPath);
        Storage::disk('public')->assertExists($secondPath);

        $this->delete('/admin/profile/cv')->assertRedirect('/admin/profile');
        Storage::disk('public')->assertMissing($secondPath);
        $this->assertNull($this->profile->fresh()->cv_path);
    }

    public function test_cv_must_be_a_pdf(): void
    {
        $this->put('/admin/profile/cv', ['cv' => UploadedFile::fake()->create('cv.html', 10, 'text/html')])
            ->assertSessionHasErrors('cv');

        $this->assertNull($this->profile->fresh()->cv_path);
    }
}
