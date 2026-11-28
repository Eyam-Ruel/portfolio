<?php

namespace App\Http\Resources;

use App\Models\SkillGroup;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin SkillGroup
 */
class SkillGroupResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'illustration' => $this->illustration->value,
            'skills' => $this->skills->pluck('name')->all(),
        ];
    }
}
