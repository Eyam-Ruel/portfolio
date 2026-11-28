<?php

namespace App\Models;

use Database\Factories\TechnologyFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Str;

/**
 * Technologie d'un projet. Alimente les filtres de la section « Projets ».
 */
#[Fillable(['name', 'slug'])]
class Technology extends Model
{
    /** @use HasFactory<TechnologyFactory> */
    use HasFactory;

    /**
     * Retrouve une technologie par son nom, ou la crée.
     */
    public static function findOrCreateByName(string $name): self
    {
        return static::firstOrCreate(['slug' => Str::slug($name)], ['name' => $name]);
    }

    /**
     * @return BelongsToMany<Project, $this>
     */
    public function projects(): BelongsToMany
    {
        return $this->belongsToMany(Project::class)->withPivot('position');
    }
}
