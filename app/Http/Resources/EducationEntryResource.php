<?php

namespace App\Http\Resources;

use App\Models\EducationEntry;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin EducationEntry
 */
class EducationEntryResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'period' => $this->period,
            'title' => $this->title,
            'place' => $this->place,
            'detail' => $this->detail,
        ];
    }
}
