<?php

namespace App\Models;

use App\Enums\SkillIllustration;
use App\Models\Concerns\HasPosition;
use Database\Factories\SkillGroupFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['name', 'illustration', 'position'])]
class SkillGroup extends Model
{
    /** @use HasFactory<SkillGroupFactory> */
    use HasFactory;

    use HasPosition;

    /**
     * @return HasMany<Skill, $this>
     */
    public function skills(): HasMany
    {
        return $this->hasMany(Skill::class)->ordered();
    }

    /**
     * Remplace les compétences du groupe par la liste fournie, dans cet ordre.
     *
     * @param  list<string>  $names
     */
    public function syncSkills(array $names): void
    {
        $this->skills()->delete();

        foreach (array_values($names) as $position => $name) {
            $this->skills()->create(['name' => $name, 'position' => $position]);
        }
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'illustration' => SkillIllustration::class,
            'position' => 'integer',
        ];
    }
}
