Add-Type -AssemblyName System.Drawing
$f=$args; $b=New-Object Drawing.Bitmap 1440,960; $g=[Drawing.Graphics]::FromImage($b); $i=0
foreach($p in $f){ $s=[Drawing.Image]::FromFile($p); $k=[Math]::Min(480/$s.Width,320/$s.Height); $g.DrawImage($s,[int](($i%3)*480),[int]([Math]::Floor($i/3)*320),[int]($s.Width*$k),[int]($s.Height*$k)); $s.Dispose(); $i++ }
$b.Save("$pwd\s1.jpg",[Drawing.Imaging.ImageFormat]::Jpeg)

