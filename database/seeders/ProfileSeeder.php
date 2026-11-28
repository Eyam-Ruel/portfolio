<?php

namespace Database\Seeders;

use App\Models\EducationEntry;
use App\Models\Expertise;
use App\Models\Profile;
use App\Models\SkillGroup;
use App\Models\SocialLink;
use Database\Seeders\Concerns\ReadsSeedData;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProfileSeeder extends Seeder
{
    use ReadsSeedData;

    /**
     * Importe le profil, les liens, le parcours, l'expertise et les compétences.
     * Relancer le seeder met à jour les lignes existantes sans créer de doublons.
     */
    public function run(): void
    {
        $data = $this->seedData('profile');

        DB::transaction(function () use ($data): void {
            $this->seedProfile($data);
            $this->seedSocialLinks($data['links']);
            $this->seedEducation($data['timeline']);
            $this->seedExpertises($data['expertise']);
            $this->seedSkills($data['skills']);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function seedProfile(array $data): void
    {
        $profile = Profile::query()->firstOrNew();

        $profile->fill([
            'name' => $data['name'],
            'role' => $data['role'],
            'school' => $data['school'],
            'availability' => $data['availability'],
            'email' => $data['email'],
            'tagline' => $data['tagline'],
            'bio' => $data['bio'],
            'anecdote' => $data['anecdote'],
            'rhythm' => $data['rhythm'],
            'cv_path' => $profile->cv_path ?? $this->importSeedFile($data['cv'], "profile/{$data['cv']}"),
        ])->save();
    }

    /**
     * @param  list<array{id: string, label: string, handle: string, url: string}>  $links
     */
    private function seedSocialLinks(array $links): void
    {
        foreach ($links as $position => $link) {
            SocialLink::updateOrCreate(
                ['platform' => $link['id']],
                ['label' => $link['label'], 'handle' => $link['handle'], 'url' => $link['url'], 'position' => $position],
            );
        }
    }

    /**
     * @param  list<array{period: string, title: string, place: string, detail: string}>  $entries
     */
    private function seedEducation(array $entries): void
    {
        foreach ($entries as $position => $entry) {
            EducationEntry::updateOrCreate(
                ['title' => $entry['title']],
                ['period' => $entry['period'], 'place' => $entry['place'], 'detail' => $entry['detail'], 'position' => $position],
            );
        }
    }

    /**
     * @param  list<string>  $labels
     */
    private function seedExpertises(array $labels): void
    {
        foreach ($labels as $position => $label) {
            Expertise::updateOrCreate(['label' => $label], ['position' => $position]);
        }
    }

    /**
     * @param  list<array{group: string, items: list<string>, icon: string}>  $groups
     */
    private function seedSkills(array $groups): void
    {
        foreach ($groups as $groupPosition => $group) {
            $skillGroup = SkillGroup::updateOrCreate(
                ['name' => $group['group']],
                ['illustration' => $group['icon'], 'position' => $groupPosition],
            );

            foreach ($group['items'] as $position => $name) {
                $skillGroup->skills()->updateOrCreate(['name' => $name], ['position' => $position]);
            }
        }
    }
}
