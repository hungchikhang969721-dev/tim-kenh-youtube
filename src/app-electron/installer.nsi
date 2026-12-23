Unicode true
!include MUI2.nsh
!include x64.nsh
!define APP "Tim Kenh YouTube"
!define EXE "Tim Kenh YouTube.exe"
!define UKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\TimKenhYouTube"
Name "Tìm Kênh YouTube"
OutFile "dist\TimKenhYouTube-Setup-23.exe"
InstallDir "$LOCALAPPDATA\Programs\TimKenhYouTube"
RequestExecutionLevel user
SetCompressor /SOLID lzma
VIProductVersion 23.0.0.0
VIAddVersionKey ProductName "Tim Kenh YouTube"
VIAddVersionKey FileDescription "Tim Kenh YouTube Setup"
VIAddVersionKey FileVersion 23.0.0
VIAddVersionKey LegalCopyright ""
!define MUI_ICON icon.ico
!define MUI_UNICON icon.ico
!define MUI_FINISHPAGE_RUN "$INSTDIR\${EXE}"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE Vietnamese

!macro WaitClosed
  retry:
  IfFileExists "$INSTDIR\${EXE}" 0 free
  ClearErrors
  FileOpen $0 "$INSTDIR\${EXE}" a
  IfErrors 0 closeit
  MessageBox MB_RETRYCANCEL|MB_ICONEXCLAMATION "Hãy đóng Tìm Kênh YouTube rồi bấm Thử lại." /SD IDCANCEL IDRETRY retry
  Abort
  closeit:
  FileClose $0
  free:
!macroend

Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_OK|MB_ICONSTOP "App cần Windows 10 trở lên, bản 64-bit."
    Abort
  ${EndIf}
FunctionEnd

Section
  !insertmacro WaitClosed
  SetOutPath "$INSTDIR"
  File /r "dist\win-unpacked\*.*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortCut "$DESKTOP\Tìm Kênh YouTube.lnk" "$INSTDIR\${EXE}"
  CreateShortCut "$SMPROGRAMS\Tìm Kênh YouTube.lnk" "$INSTDIR\${EXE}"
  WriteRegStr HKCU "${UKEY}" DisplayName "Tìm Kênh YouTube"
  WriteRegStr HKCU "${UKEY}" DisplayVersion "23.0.0"
  WriteRegStr HKCU "${UKEY}" DisplayIcon "$INSTDIR\${EXE}"
  WriteRegStr HKCU "${UKEY}" UninstallString '"$INSTDIR\Uninstall.exe"'
  WriteRegDWORD HKCU "${UKEY}" NoModify 1
  WriteRegDWORD HKCU "${UKEY}" NoRepair 1
SectionEnd

Section Uninstall
  !insertmacro WaitClosed
  SetOutPath "$TEMP"
  Delete "$DESKTOP\Tìm Kênh YouTube.lnk"
  Delete "$SMPROGRAMS\Tìm Kênh YouTube.lnk"
  RMDir /r "$LOCALAPPDATA\Programs\TimKenhYouTube"
  ; Xóa cả dữ liệu app, gồm khóa API đã lưu
  RMDir /r "$APPDATA\${APP}"
  DeleteRegKey HKCU "${UKEY}"
SectionEnd
