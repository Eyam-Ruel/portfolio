<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ReorderableList;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ReorderRequest;
use Illuminate\Http\RedirectResponse;

class ReorderController extends Controller
{
    /**
     * Enregistre l'ordre d'affichage d'une liste (liens, parcours, expertise, groupes de compétences).
     */
    public function __invoke(ReorderRequest $request, ReorderableList $list): RedirectResponse
    {
        $list->modelClass()::reorder(array_map('intval', $request->validated('ids')));

        return back();
    }
}
