<?php

namespace App\Models;

use App\Models\Concerns\HasPosition;
use Database\Factories\SkillFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['skill_group_id', 'name', 'position'])]
class Skill extends Model
{
    /** @use HasFactory<SkillFactory> */
    use HasFactory;

    use HasPosition;

    /**
     * @return BelongsTo<SkillGroup, $this>
     */
    public function group(): BelongsTo
    {
        return $this->belongsTo(SkillGroup::class, 'skill_group_id');
    }

    /**
     * Les compétences sont ordonnées au sein de leur groupe.
     *
     * @return Builder<self>
     */
    protected function siblingsQuery(): Builder
    {
        return static::query()->where('skill_group_id', $this->skill_group_id);
    }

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
