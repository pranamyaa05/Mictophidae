#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")"
mkdir -p build
os=$(uname -s)
if [ "$os" = Darwin ]; then
    library=build/libdm.dylib
    shared=-dynamiclib
else
    library=build/libdm.so
    shared=-shared
fi
"${CC:-cc}" -std=c17 -O3 -Wall -Wextra -Werror -fPIC "$shared" core/*.c -lm -o "$library"
"${CC:-cc}" -std=c17 -O3 -Wall -Wextra -Werror core/*.c tests/test_core.c -lm -o build/dm_tests
build/dm_tests > build/validation.txt
cat build/validation.txt
