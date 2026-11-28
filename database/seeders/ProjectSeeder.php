<?php

namespace Database\Seeders;

use App\Models\Project;
use Database\Seeders\Concerns\ReadsSeedData;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ProjectSeeder extends Seeder
{
    use ReadsSeedData;

    /**
     * Importe les projets avec leur stack, leurs compétences et leur image.
     * Relancer le seeder met à jour les projets existants (identifiés par leur slug).
     */
    public function run(): void
    {
        $projects = $this->seedData('projects');

        DB::transaction(function () use ($projects): void {
            foreach ($projects as $position => $data) {
                $project = Project::updateOrCreate(['slug' => $data['id']], [
                    'title' => $data['title'],
                    'summary' => $data['summary'],
                    'image_path' => $data['image'] ? $this->importSeedFile($data['image'], $data['image']) : null,
                    'image_alt' => $data['imageAlt'] ?: null,
                    'image_width' => $data['imageWidth'] ?? null,
                    'image_height' => $data['imageHeight'] ?? null,
                    'url' => $data['url'],
                    'started_on' => "{$data['start']}-01",
                    'ended_on' => $data['end'] ? "{$data['end']}-01" : null,
                    'is_featured' => $data['featured'],
                    'is_visible' => true,
                    'position' => $position,
                ]);

                $project->syncTechnologies($data['stack']);
                $project->syncSkills($data['skills']);
            }
        });
    }
}
