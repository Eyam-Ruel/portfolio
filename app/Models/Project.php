<?php

namespace App\Models;

use App\Models\Concerns\HasPosition;
use App\Services\ImageStorage;
use Database\Factories\ProjectFactory;
use Illuminate\Database\Eloquent\Attributes\Appends;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['slug', 'title', 'summary', 'image_path', 'image_alt', 'image_width', 'image_height', 'url', 'started_on', 'ended_on', 'is_featured', 'is_visible', 'position'])]
#[Appends(['image_url'])]
class Project extends Model
{
    /** @use HasFactory<ProjectFactory> */
    use HasFactory;

    use HasPosition;

    /**
     * Dossier des images de projets sur le disque `public`.
     */
    public const IMAGE_DIRECTORY = 'projects';

    /**
     * Un seul projet peut être mis en avant : en marquer un retire la mise en avant des autres.
     */
    protected static function booted(): void
    {
        static::saved(function (self $project): void {
            if ($project->is_featured && ($project->wasRecentlyCreated || $project->wasChanged('is_featured'))) {
                static::query()->whereKeyNot($project->getKey())->where('is_featured', true)->update(['is_featured' => false]);
            }
        });
    }

    /**
     * @return Attribute<string|null, never>
     */
    protected function imageUrl(): Attribute
    {
        return Attribute::get(fn (): ?string => ImageStorage::url($this->image_path));
    }

    /**
     * Stack technique, dans l'ordre d'affichage.
     *
     * @return BelongsToMany<Technology, $this>
     */
    public function technologies(): BelongsToMany
    {
        return $this->belongsToMany(Technology::class)
            ->withPivot('position')
            ->orderByPivot('position');
    }

    /**
     * @return HasMany<ProjectSkill, $this>
     */
    public function skills(): HasMany
    {
        return $this->hasMany(ProjectSkill::class)->orderBy('position');
    }

    /**
     * Remplace la stack du projet en conservant l'ordre des noms fournis.
     *
     * @param  list<string>  $names
     */
    public function syncTechnologies(array $names): void
    {
        $this->technologies()->sync(
            collect($names)
                ->map(fn (string $name): string => trim($name))
                ->filter()
                ->unique(fn (string $name): string => mb_strtolower($name))
                ->values()
                ->mapWithKeys(fn (string $name, int $index): array => [
                    Technology::findOrCreateByName($name)->id => ['position' => $index],
                ])
                ->all(),
        );
    }

    /**
     * Remplace les compétences du projet en conservant l'ordre fourni.
     *
     * @param  list<string>  $labels
     */
    public function syncSkills(array $labels): void
    {
        $this->skills()->delete();

        collect($labels)
            ->map(fn (string $label): string => trim($label))
            ->filter()
            ->values()
            ->each(fn (string $label, int $index) => $this->skills()->create([
                'label' => $label,
                'position' => $index,
            ]));
    }

    /**
     * Projets publiés : le projet mis en avant d'abord, puis du plus récent au plus ancien.
     *
     * @param  Builder<self>  $query
     */
    #[Scope]
    protected function published(Builder $query): void
    {
        $query->where('is_visible', true)
            ->orderByDesc('is_featured')
            ->orderByDesc('started_on')
            ->orderBy('position');
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'started_on' => 'date:Y-m',
            'ended_on' => 'date:Y-m',
            'is_featured' => 'boolean',
            'is_visible' => 'boolean',
            'image_width' => 'integer',
            'image_height' => 'integer',
            'position' => 'integer',
        ];
    }
}
