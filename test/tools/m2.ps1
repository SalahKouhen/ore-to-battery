Add-Type -AssemblyName System.Drawing
$f=$args; $b=New-Object Drawing.Bitmap 1600,1200; $g=[Drawing.Graphics]::FromImage($b); $i=0
foreach($p in $f){ $s=[Drawing.Image]::FromFile($p); $k=[Math]::Min(400/$s.Width,300/$s.Height); $g.DrawImage($s,[int](($i%4)*400),[int]([Math]::Floor($i/4)*300),[int]($s.Width*$k),[int]($s.Height*$k)); $s.Dispose(); $i++ }
$b.Save("$pwd\s2.jpg",[Drawing.Imaging.ImageFormat]::Jpeg)

