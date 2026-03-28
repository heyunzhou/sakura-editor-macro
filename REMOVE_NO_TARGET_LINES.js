//キーボードマクロのファイル

var msg = ""
var defaultValue = "";
var maxInputNum
var input = Editor.InputBox( msg, defaultValue,  maxInputNum);
if(input != "") { 
	Editor.ReplaceAll('^(?!.*' + input + ').*\\r\\n', '', 28);	// すべて置換
	Editor.ReDraw(0);	// 再描画
}

