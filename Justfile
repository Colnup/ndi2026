main:
    docker build -t ndi2026 .
    docker run --rm -p 8080:8080 ndi2026
