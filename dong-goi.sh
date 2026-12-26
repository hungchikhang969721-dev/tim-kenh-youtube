#!/bin/sh
# Đóng gói bộ cài: ./dong-goi.sh 27  (cần makensis; sửa số bản trong tim-kenh-youtube.html trước)
set -e; cd "$(dirname "$0")"; N=$1; [ -n "$N" ]; grep -q "Bản $N<" tim-kenh-youtube.html
node tests/e2e.js; node tests/kenh-that-test.js
sed -i "s/TimKenhYouTube-Nhe-[0-9a-z]*\.exe/TimKenhYouTube-Nhe-$N.exe/g" README.md src/bo-cai-nhe/installer.nsi
sed -i "s/DisplayVersion \"[0-9.]*\"/DisplayVersion \"$N.0.0\"/" src/bo-cai-nhe/installer.nsi
rm -f TimKenhYouTube-Nhe-*.exe; (cd src/bo-cai-nhe && makensis -V2 installer.nsi); ls -l TimKenhYouTube-Nhe-$N.exe
