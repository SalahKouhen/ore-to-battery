import CoreAudio
import Foundation
// hdmi.swift [hdmi|bltn]: make the TV (or the Mac's speakers) the sound output
func get<T>(_ id: AudioObjectID,_ sel: AudioObjectPropertySelector,_ scope: AudioObjectPropertyScope,_ v: inout T)->OSStatus{var a=AudioObjectPropertyAddress(mSelector:sel,mScope:scope,mElement:0);var n=UInt32(MemoryLayout<T>.size);return AudioObjectGetPropertyData(id,&a,0,nil,&n,&v)}
let sys=AudioObjectID(kAudioObjectSystemObject)
var a=AudioObjectPropertyAddress(mSelector:kAudioHardwarePropertyDevices,mScope:kAudioObjectPropertyScopeGlobal,mElement:0);var n:UInt32=0
AudioObjectGetPropertyDataSize(sys,&a,0,nil,&n);var ids=[AudioObjectID](repeating:0,count:Int(n)/4);AudioObjectGetPropertyData(sys,&a,0,nil,&n,&ids)
let want:UInt32=CommandLine.arguments.last=="bltn" ? 0x626c746e : 0x68646d69
for d in ids{var t:UInt32=0;_=get(d,kAudioDevicePropertyTransportType,kAudioObjectPropertyScopeGlobal,&t);var oa=AudioObjectPropertyAddress(mSelector:kAudioDevicePropertyStreams,mScope:kAudioObjectPropertyScopeOutput,mElement:0);var on:UInt32=0;AudioObjectGetPropertyDataSize(d,&oa,0,nil,&on)
 if t==want && on>0{var x=d;var da=AudioObjectPropertyAddress(mSelector:kAudioHardwarePropertyDefaultOutputDevice,mScope:kAudioObjectPropertyScopeGlobal,mElement:0);print("set",d,AudioObjectSetPropertyData(sys,&da,0,nil,4,&x))}}
