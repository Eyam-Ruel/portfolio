<?php

namespace App\Models;

use App\Models\Concerns\HasPosition;
use Database\Factories\EducationEntryFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Étape du parcours (formation, diplôme) affichée dans la section « À propos ».
 */
#[Fillable(['period', 'title', 'place', 'detail', 'position'])]
class EducationEntry extends Model
{
    /** @use HasFactory<EducationEntryFactory> */
    use HasFactory;

    use HasPosition;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'position' => 'integer',
        ];
    }
}
