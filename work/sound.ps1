$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Speech
$s=New-Object System.Speech.Synthesis.SpeechSynthesizer
$s.SelectVoice('Microsoft Yating')
$s.Rate=0
$lines=Get-Content -Encoding UTF8 -Raw work/lines.json | ConvertFrom-Json
$i=0
foreach ($line in $lines){
  $s.SetOutputToWaveFile("$pwd\work\speech$i.wav")
  $s.Speak($line)
  $s.SetOutputToNull()
  & .\work\movie_lib\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe -v error -i "work/speech$i.wav" -ar 24000 -ac 1 -b:a 48k "assets/$i.mp3"
  if ($LASTEXITCODE -ne 0){ throw "轉檔失敗 $i" }
  $i++
}
$s.Dispose()
Write-Output $i
