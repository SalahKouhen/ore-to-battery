Add-Type -AssemblyName System.Drawing
$f=$args; $b=New-Object Drawing.Bitmap 1600,1000; $g=[Drawing.Graphics]::FromImage($b); $i=0
foreach($p in $f){ $s=[Drawing.Image]::FromFile($p); $k=[Math]::Min(800/$s.Width,500/$s.Height); $g.DrawImage($s,[int](($i%2)*800),[int]([Math]::Floor($i/2)*500),[int]($s.Width*$k),[int]($s.Height*$k)); $s.Dispose(); $i++ }
$b.Save("$pwd\s3.jpg",[Drawing.Imaging.ImageFormat]::Jpeg)

