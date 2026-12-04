main:
    docker build -t ndi2026 .
    docker run --rm -p 8080:8080 ndi2026

# Single self-contained page in dist/index.html, for external hosting
html:
    docker build --target html --output type=local,dest=dist .
