$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Speech
$voice=New-Object System.Speech.Synthesis.SpeechSynthesizer
$voice.SelectVoice('Microsoft Yating')
$voice.Rate=0
foreach ($group in 'craft','sports','mind'){
  $games=Get-Content -Raw -Encoding UTF8 "work/$group-meta.json" | ConvertFrom-Json
  foreach($game in $games) {
    $id=$game[0]
    if ($id -notmatch '^[12][A-D]-[0-9]{1,2}$'){throw '班別編號有誤'}
    $file="assets/game-$id.mp3"
    if(Test-Path -LiteralPath $file){continue}
    $voice.SetOutputToWaveFile("$pwd\work\game-$id.wav")
    $voice.Speak($game[2])
    $voice.SetOutputToNull()
    & .\work\movie_lib\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe -v error -i "work/game-$id.wav" -ar 24000 -ac 1 -b:a 48k $file
    if ($LASTEXITCODE -ne 0){ throw "語音轉檔失敗 $id" }
  }
}
$voice.Dispose()
Get-ChildItem assets/game-*.mp3 | Measure-Object Length -Sum -Minimum
