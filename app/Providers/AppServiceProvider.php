<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Inertia\ExceptionResponse;
use Inertia\Inertia;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Statuts rendus par la page d'erreur React plutôt que par la page Laravel par défaut.
     */
    private const INERTIA_ERROR_STATUSES = [403, 404, 419, 429, 500, 503];

    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // En développement, une propriété non remplissable ou chargée paresseusement lève une exception au lieu d'être ignorée.
        Model::shouldBeStrict(! $this->app->isProduction());

        $this->renderErrorPagesWithInertia();
        $this->limitContactMessages();
    }

    /**
     * Limite le formulaire de contact à 5 messages par heure et par adresse IP, contre le spam.
     */
    private function limitContactMessages(): void
    {
        RateLimiter::for('contact', fn (Request $request) => Limit::perHour(5)
            ->by($request->ip())
            ->response(fn () => back()->withErrors([
                'message' => 'Trop de messages envoyés. Réessayez dans une heure ou écrivez-moi directement par e-mail.',
            ])));
    }

    /**
     * En production, les erreurs affichent une page du site : jamais de page blanche ni de trace d'erreur.
     * En mode debug, la page détaillée de Laravel reste affichée pour les erreurs serveur.
     */
    private function renderErrorPagesWithInertia(): void
    {
        Inertia::handleExceptionsUsing(function (ExceptionResponse $response) {
            $status = $response->statusCode();

            if (! in_array($status, self::INERTIA_ERROR_STATUSES, true)) {
                return null;
            }

            if ($status >= 500 && config('app.debug')) {
                return null;
            }

            return $response->render('Error', ['status' => $status])->withSharedData();
        });
    }
}
