<?php

namespace App\Http\Requests\Admin;

use App\Enums\ReorderableList;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Validator;

/**
 * Nouvel ordre d'une liste : tous ses identifiants, chacun une seule fois.
 */
class ReorderRequest extends AdminRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'ids' => ['required', 'list'],
            'ids.*' => ['integer', 'distinct'],
        ];
    }

    /**
     * Refuse un ordre qui ne contient pas exactement les éléments existants (liste modifiée entre-temps).
     *
     * @return array<int, callable(Validator): void>
     */
    public function after(): array
    {
        return [
            function (Validator $validator): void {
                if ($validator->errors()->isNotEmpty()) {
                    return;
                }

                $expected = $this->list()->modelClass()::query()->pluck('id')->sort()->values()->all();
                $received = collect($this->input('ids'))->map(fn ($id): int => (int) $id)->sort()->values()->all();

                if ($expected !== $received) {
                    $validator->errors()->add('ids', "L'ordre envoyé ne correspond plus à la liste. Rechargez la page.");
                }
            },
        ];
    }

    public function list(): ReorderableList
    {
        return $this->route('list');
    }
}
