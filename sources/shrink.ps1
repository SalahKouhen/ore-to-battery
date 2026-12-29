# shrink.ps1 in out x y w h  (fractions of the picture): crops and scales a photo to 1100 px wide
param($i,$o,[double]$x,[double]$y,[double]$w,[double]$h)
Add-Type -AssemblyName System.Drawing
$s=[Drawing.Image]::FromFile((Resolve-Path $i));$r=New-Object Drawing.Rectangle ([int]($x*$s.Width)),([int]($y*$s.Height)),([int]($w*$s.Width)),([int]($h*$s.Height))
$H=[int](1100*$r.Height/$r.Width);$b=New-Object Drawing.Bitmap 1100,$H;$g=[Drawing.Graphics]::FromImage($b);$g.InterpolationMode="HighQualityBicubic"
$g.DrawImage($s,(New-Object Drawing.Rectangle 0,0,1100,$H),$r,"Pixel");$c=[Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()|?{$_.MimeType -eq "image/jpeg"}
$p=New-Object Drawing.Imaging.EncoderParameters 1;$p.Param[0]=New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality),([long]80)
$b.Save("$pwd\$o",$c,$p);$s.Dispose()
