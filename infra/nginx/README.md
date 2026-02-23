# Nginx Local Mode (Simple Explanation)

Nginx acts like a local traffic router.

- `https://api.showcase.local` goes to mini API server (`localhost:5101`)
- `https://auth.showcase.local` goes to mini Auth server (`localhost:5102`)

This is optional advanced mode. For most testing, use `infra/tunnel/README.md` first.

## Setup

1. Generate local certs with mkcert:

```bash
mkcert -install
mkcert -cert-file api.showcase.local.pem -key-file api.showcase.local-key.pem api.showcase.local
mkcert -cert-file auth.showcase.local.pem -key-file auth.showcase.local-key.pem auth.showcase.local
```

2. Put certs where nginx expects:

- `/etc/nginx/certs/api.showcase.local.pem`
- `/etc/nginx/certs/api.showcase.local-key.pem`
- `/etc/nginx/certs/auth.showcase.local.pem`
- `/etc/nginx/certs/auth.showcase.local-key.pem`

3. Add local DNS/router DNS entries so both hostnames resolve to your laptop.

4. Start nginx with this config:

```bash
nginx -c "$(pwd)/infra/nginx/dev.conf"
```

5. Verify:

```bash
curl -I https://api.showcase.local/health
curl -I https://auth.showcase.local/health
```
