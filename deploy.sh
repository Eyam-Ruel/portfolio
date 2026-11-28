#!/usr/bin/env bash
#
# Mise en ligne du portfolio sur alwaysdata (offre gratuite).
# Utiliser un compte alwaysdata dédié à ce site : le script configure le site du compte.
#
#   ./deploy.sh setup   Première mise en ligne : prépare le compte via l'API alwaysdata
#                       (PHP, base MySQL, site, SSH), envoie le code, crée le .env et la base.
#   ./deploy.sh         Mise à jour : recompile les assets, envoie le code, lance les migrations.
#
# Les identifiants sont lus dans .deploy.env (jamais envoyé sur le serveur, ignoré par git).

set -euo pipefail
cd "$(dirname "$0")"

MODE="${1:-update}"
REMOTE_DIR="www/portfolio"
PHP_VERSION="8.5"

fail() {
    printf '\n\033[31m✗ %s\033[0m\n' "$1" >&2
    exit 1
}

step() {
    printf '\n\033[33m▸ %s\033[0m\n' "$1"
}

[[ -f .deploy.env ]] || fail "Fichier .deploy.env introuvable."
# shellcheck source=/dev/null
source .deploy.env

for variable in ALWAYSDATA_ACCOUNT ALWAYSDATA_API_KEY SSH_PASSWORD; do
    [[ -n "${!variable:-}" ]] || fail "Renseignez $variable dans .deploy.env."
done

if [[ "$MODE" == "setup" ]]; then
    for variable in DB_PASSWORD RESEND_API_KEY ADMIN_EMAIL ADMIN_PASSWORD; do
        [[ -n "${!variable:-}" ]] || fail "Renseignez $variable dans .deploy.env."
    done
fi

ACCOUNT="$ALWAYSDATA_ACCOUNT"
SITE_URL="${SITE_URL:-https://$ACCOUNT.alwaysdata.net}"
DB_NAME="${ACCOUNT}_portfolio"

# --- API alwaysdata -----------------------------------------------------------

api() {
    local method="$1" path="$2" data="${3:-}"
    local arguments=(-sS --fail-with-body -X "$method" -u "$ALWAYSDATA_API_KEY account=$ACCOUNT:" -H 'Content-Type: application/json')
    [[ -n "$data" ]] && arguments+=(--data "$data")

    curl "${arguments[@]}" "https://api.alwaysdata.com/v1$path" || fail "Appel API refusé : $method $path"
}

# Affiche le nombre d'éléments de la liste JSON (stdin).
count_items() {
    php -r 'echo count(json_decode(stream_get_contents(STDIN), true) ?: []);'
}

# Affiche l'id du premier élément de la liste JSON (stdin) dont le champ $1 vaut $2, ou rien.
find_id() {
    php -r '
        $items = json_decode(stream_get_contents(STDIN), true) ?: [];
        foreach ($items as $item) {
            if ($argv[1] === "*" || ($item[$argv[1]] ?? null) === $argv[2]) {
                echo $item["id"];
                exit;
            }
        }
    ' "$1" "${2:-}"
}

provision() {
    step "Compte alwaysdata : PHP $PHP_VERSION en ligne de commande"
    api PATCH /environment/php/ "{\"php_version\": \"$PHP_VERSION\"}" > /dev/null

    step "Base MySQL $DB_NAME"
    if [[ -z "$(api GET /database/user/ | find_id name "$DB_NAME")" ]]; then
        api POST /database/user/ "{\"name\": \"$DB_NAME\", \"password\": \"$DB_PASSWORD\", \"type\": \"MYSQL\"}" > /dev/null
    fi
    if [[ -z "$(api GET /database/ | find_id name "$DB_NAME")" ]]; then
        api POST /database/ "{\"name\": \"$DB_NAME\", \"type\": \"MYSQL\", \"permissions\": {\"$DB_NAME\": \"FULL\"}}" > /dev/null
    fi

    step "Site web : racine $REMOTE_DIR/public, HTTPS forcé"
    local sites site_id
    sites="$(api GET /site/)"
    # Garde-fou : sur un compte partagé avec un autre projet, on modifierait le mauvais site.
    [[ "$(count_items <<< "$sites")" == "1" ]] || fail "Le compte doit contenir un seul site (compte dédié au portfolio)."
    site_id="$(find_id '*' <<< "$sites")"
    [[ -n "$site_id" ]] || fail "Aucun site trouvé sur le compte alwaysdata."
    api PATCH "/site/$site_id/" "{\"type\": \"php\", \"path\": \"/$REMOTE_DIR/public/\", \"php_version\": \"$PHP_VERSION\", \"ssl_force\": true}" > /dev/null

    step "Accès SSH par mot de passe"
    local ssh_id
    ssh_id="$(api GET /ssh/ | find_id name "$ACCOUNT")"
    [[ -n "$ssh_id" ]] || fail "Utilisateur SSH « $ACCOUNT » introuvable."
    api PATCH "/ssh/$ssh_id/" "{\"can_use_password\": true, \"password\": \"$SSH_PASSWORD\"}" > /dev/null
}

restart_site() {
    local site_id
    site_id="$(api GET /site/ | find_id '*')"
    api POST "/site/$site_id/restart/" > /dev/null
}

# --- SSH sans saisie : le mot de passe est fourni par SSH_ASKPASS -------------

WORK_DIR="$(mktemp -d)"
trap 'ssh -o ControlPath="$WORK_DIR/ssh" -O exit "$ACCOUNT@ssh-$ACCOUNT.alwaysdata.net" 2>/dev/null || true; rm -rf "$WORK_DIR"' EXIT

printf '#!/bin/sh\nprintf "%%s\\n" "$DEPLOY_SSH_PASSWORD"\n' > "$WORK_DIR/askpass"
chmod 700 "$WORK_DIR/askpass"
export DEPLOY_SSH_PASSWORD="$SSH_PASSWORD" SSH_ASKPASS="$WORK_DIR/askpass" SSH_ASKPASS_REQUIRE=force DISPLAY="${DISPLAY:-:0}"

SSH_TARGET="$ACCOUNT@ssh-$ACCOUNT.alwaysdata.net"
SSH_COMMAND="ssh -o ControlMaster=auto -o ControlPath=$WORK_DIR/ssh -o ControlPersist=300 -o StrictHostKeyChecking=accept-new"

remote() {
    $SSH_COMMAND "$SSH_TARGET" "$@"
}

upload_code() {
    step "Compilation des assets"
    npm run build

    step "Envoi du code"
    remote "mkdir -p $REMOTE_DIR"
    rsync -az --delete -e "$SSH_COMMAND" \
        --exclude '/.git' --exclude '/.ai' --exclude '/.claude' --exclude '/.codex' --exclude '/.idea' --exclude '/.vscode' \
        --exclude '/.env*' --exclude '/.deploy.env' --exclude '/deploy.sh' \
        --exclude '/node_modules' --exclude '/vendor' --exclude '/tests' --exclude '/.github' --exclude '/bootstrap/ssr' \
        --exclude '/.phpunit.cache' --exclude '/.phpunit.result.cache' --exclude '/phpunit.xml' \
        --exclude '.DS_Store' --exclude '/CLAUDE.md' --exclude '/README.md' \
        --exclude '/public/hot' --exclude '/public/storage' --exclude '/public/fonts-manifest.dev.json' \
        --exclude '/bootstrap/cache/*.php' \
        --exclude '/database/*.sqlite' \
        --exclude '/storage/logs/*' --exclude '/storage/app/public/*' --exclude '/storage/app/private/*' \
        --exclude '/storage/framework/cache/data/*' --exclude '/storage/framework/sessions/*' --exclude '/storage/framework/views/*' \
        ./ "$SSH_TARGET:$REMOTE_DIR/"
}

write_env_file() {
    step "Création du .env de production"
    remote "cat > $REMOTE_DIR/.env && chmod 600 $REMOTE_DIR/.env" <<ENV
APP_NAME="Eyam RUEL"
APP_ENV=production
APP_KEY=
APP_DEBUG=false
APP_URL=$SITE_URL

APP_LOCALE=fr
APP_FALLBACK_LOCALE=fr

LOG_CHANNEL=stack
LOG_STACK=single
LOG_LEVEL=error

DB_CONNECTION=mysql
DB_HOST=mysql-$ACCOUNT.alwaysdata.net
DB_PORT=3306
DB_DATABASE=$DB_NAME
DB_USERNAME=$DB_NAME
DB_PASSWORD=$DB_PASSWORD

SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_SECURE_COOKIE=true
CACHE_STORE=database
QUEUE_CONNECTION=database
FILESYSTEM_DISK=local

MAIL_MAILER=smtp
MAIL_SCHEME=smtp
MAIL_HOST=smtp.resend.com
MAIL_PORT=587
MAIL_USERNAME=resend
MAIL_PASSWORD=$RESEND_API_KEY
MAIL_FROM_ADDRESS="${MAIL_FROM_ADDRESS:-onboarding@resend.dev}"
MAIL_FROM_NAME="\${APP_NAME}"
MAIL_CONTACT_RECIPIENT=${CONTACT_RECIPIENT:-}

INERTIA_SSR_ENABLED=false

ADMIN_EMAIL=$ADMIN_EMAIL
ENV
}

install_dependencies() {
    step "Dépendances PHP"
    remote "php -r 'exit(version_compare(PHP_VERSION, \"8.3\", \">=\") ? 0 : 1);'" || fail "PHP du serveur antérieur à 8.3."
    remote "cd $REMOTE_DIR && composer install --no-dev --optimize-autoloader --no-interaction --no-progress"
}

# --- Déroulé ------------------------------------------------------------------

if [[ "$MODE" == "setup" ]]; then
    provision
    upload_code

    if remote "test -f $REMOTE_DIR/.env"; then
        printf '\n.env déjà présent sur le serveur : conservé, base non réinitialisée.\n'
        install_dependencies
        remote "cd $REMOTE_DIR && php artisan migrate --force && php artisan optimize"
    else
        write_env_file
        install_dependencies

        step "Clé d'application, tables et contenu initial"
        remote "cd $REMOTE_DIR && php artisan key:generate --force && php artisan config:clear && php artisan migrate --force"
        # Le mot de passe admin passe par l'entrée standard : il n'est écrit ni dans le .env ni dans l'historique.
        remote "cd $REMOTE_DIR && read -r ADMIN_PASSWORD && export ADMIN_PASSWORD && php artisan db:seed --force" <<< "$ADMIN_PASSWORD"
        remote "cd $REMOTE_DIR && php artisan storage:link && php artisan optimize"
    fi
elif [[ "$MODE" == "update" ]]; then
    upload_code
    install_dependencies

    step "Migrations et caches"
    remote "cd $REMOTE_DIR && php artisan migrate --force && php artisan optimize"
else
    fail "Mode inconnu : $MODE (attendu : setup, ou rien pour une mise à jour)."
fi

restart_site

step "Vérification"
sleep 3
status="$(curl -s -o /dev/null -w '%{http_code}' "$SITE_URL/up" || true)"
[[ "$status" == "200" ]] || fail "Le site répond $status sur $SITE_URL/up. Logs : ssh $SSH_TARGET puis tail $REMOTE_DIR/storage/logs/laravel.log"

printf '\n\033[32m✓ En ligne : %s\033[0m\n' "$SITE_URL"
