Unicode true
!include MUI2.nsh
!include WordFunc.nsh
!define UKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\TimKenhYouTubeNhe"
!define DIR "$LOCALAPPDATA\Programs\TimKenhYouTubeNhe"
Name "Tìm Kênh YouTube"
OutFile "../../TimKenhYouTube-Nhe-23b.exe"
InstallDir "${DIR}"
RequestExecutionLevel user
SetCompressor /SOLID lzma
Var EDGE
!define MUI_ICON icon.ico
!define MUI_UNICON icon.ico
!define MUI_FINISHPAGE_RUN
!define MUI_FINISHPAGE_RUN_FUNCTION OpenApp
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE Vietnamese
Function OpenApp
  ExecShell "open" "$DESKTOP\Tìm Kênh YouTube.lnk"
FunctionEnd
Function .onInit
  ReadRegStr $EDGE HKLM "SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\msedge.exe" ""
  IfFileExists "$EDGE" ok
  StrCpy $EDGE "$PROGRAMFILES32\Microsoft\Edge\Application\msedge.exe"
  IfFileExists "$EDGE" ok
  StrCpy $EDGE "$PROGRAMFILES64\Google\Chrome\Application\chrome.exe"
  IfFileExists "$EDGE" ok
  MessageBox MB_OK|MB_ICONSTOP "Không tìm thấy Microsoft Edge hoặc Google Chrome trên máy."
  Abort
  ok:
FunctionEnd
Section
  SetOutPath "$INSTDIR"
  File "/oname=index.html" "../../tim-kenh-youtube.html"
  File icon.ico
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  ; Edge không nhận --app có chữ có dấu nên phải mã hóa %XX theo UTF-8
  ${WordReplace} "file:///$INSTDIR\index.html" "\" "/" "+" $2
  System::Call 'shlwapi::UrlEscapeW(w r2, w .r4, *i 1024, i 0x40000) i .r3'
  StrCmp $3 0 0 +2
  StrCpy $2 $4
  StrCpy $1 '--app="$2" --user-data-dir="$INSTDIR\data" --no-first-run --no-default-browser-check --window-size=1400,900'
  CreateShortCut "$DESKTOP\Tìm Kênh YouTube.lnk" "$EDGE" "$1" "$INSTDIR\icon.ico"
  CreateShortCut "$SMPROGRAMS\Tìm Kênh YouTube.lnk" "$EDGE" "$1" "$INSTDIR\icon.ico"
  WriteRegStr HKCU "${UKEY}" DisplayName "Tìm Kênh YouTube (bản nhẹ)"
  WriteRegStr HKCU "${UKEY}" DisplayVersion "23.0.0"
  WriteRegStr HKCU "${UKEY}" DisplayIcon "$INSTDIR\icon.ico"
  WriteRegStr HKCU "${UKEY}" UninstallString '"$INSTDIR\Uninstall.exe"'
SectionEnd
Section Uninstall
  SetOutPath "$TEMP"
  Delete "$DESKTOP\Tìm Kênh YouTube.lnk"
  Delete "$SMPROGRAMS\Tìm Kênh YouTube.lnk"
  RMDir /r "${DIR}"
  DeleteRegKey HKCU "${UKEY}"
SectionEnd
