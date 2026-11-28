<?php

namespace App\Models;

use Database\Factories\ProfileFactory;
use Illuminate\Database\Eloquent\Attributes\Appends;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

/**
 * Profil affiché sur le site. La table ne contient qu'une seule ligne.
 */
#[Fillable(['name', 'role', 'school', 'availability', 'email', 'tagline', 'bio', 'anecdote', 'rhythm', 'cv_path'])]
#[Appends(['cv_url'])]
class Profile extends Model
{
    /** @use HasFactory<ProfileFactory> */
    use HasFactory;

    /**
     * Dossier des fichiers du profil (CV) sur le disque `public`.
     */
    public const FILE_DIRECTORY = 'profile';

    /**
     * Retourne le profil unique du site.
     */
    public static function current(): self
    {
        return static::query()->firstOrFail();
    }

    /**
     * @return Attribute<string|null, never>
     */
    protected function cvUrl(): Attribute
    {
        return Attribute::get(fn (): ?string => $this->cv_path === null ? null : Storage::disk('public')->url($this->cv_path));
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'bio' => 'array',
        ];
    }
}
