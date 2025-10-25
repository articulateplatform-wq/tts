var _0x2bd5f4 = _0x6f55;
(function (_0x2af33b, _0x184484) {
  var _0x3eaa8a = _0x6f55, _0x15900f = _0x2af33b();
  while (!![]) {
    try {
      var _0x14b7b2 =
        -parseInt(_0x3eaa8a(0x1ea)) / 0x1 *
        (parseInt(_0x3eaa8a(0x1d9)) / 0x2) +
        -parseInt(_0x3eaa8a(0x1e6)) / 0x3 *
        (-parseInt(_0x3eaa8a(0x1eb)) / 0x4) +
        parseInt(_0x3eaa8a(0x1db)) / 0x5 *
        (-parseInt(_0x3eaa8a(0x1e0)) / 0x6) +
        -parseInt(_0x3eaa8a(0x1da)) / 0x7 *
        (parseInt(_0x3eaa8a(0x1e8)) / 0x8) +
        parseInt(_0x3eaa8a(0x1e2)) / 0x9 +
        parseInt(_0x3eaa8a(0x1df)) / 0xa +
        parseInt(_0x3eaa8a(0x1dd)) / 0xb *
        (parseInt(_0x3eaa8a(0x1e3)) / 0xc);
      if (_0x14b7b2 === _0x184484) break;
      else _0x15900f['push'](_0x15900f['shift']());
    } catch (_0x458f02) {
      _0x15900f['push'](_0x15900f['shift']());
    }
  }
}(_0x2f1a, 0x4e21f));

var currentSelection = null;

function speakSelectedText(_0x2f74b7) {
  var _0x1dcf17 = _0x6f55,
    _0x18caf4 = window[_0x1dcf17(0x1dc)]()[_0x1dcf17(0x1e9)]();
  if (_0x18caf4 !== '' && _0x18caf4 !== currentSelection) {
    var _0x163a61 = new SpeechSynthesisUtterance(_0x18caf4);
    _0x163a61[_0x1dcf17(0x1d6)] = _0x1dcf17(0x1e1);
    window[_0x1dcf17(0x1e7)][_0x1dcf17(0x1d8)](_0x163a61);
    currentSelection = _0x18caf4;
  }
}

function stopSpeaking(_0x37ff56) {
  var _0x42de7c = _0x6f55;
  if (
    _0x37ff56[_0x42de7c(0x1e5)][_0x42de7c(0x1de)][_0x42de7c(0x1d7)]() === 'input' ||
    _0x37ff56['target'][_0x42de7c(0x1de)][_0x42de7c(0x1d7)]() === _0x42de7c(0x1ec)
  ) return;
  var _0x4daf2a = window['getSelection']()[_0x42de7c(0x1e9)]();
  _0x4daf2a !== currentSelection &&
    (window[_0x42de7c(0x1e7)]['cancel'](), currentSelection = null);
}

function _0x6f55(_0x562102, _0x1e505a) {
  var _0x2f1aed = _0x2f1a();
  return _0x6f55 = function (_0x6f55c7, _0x23513f) {
    _0x6f55c7 = _0x6f55c7 - 0x1d6;
    var _0x5275e1 = _0x2f1aed[_0x6f55c7];
    return _0x5275e1;
  }, _0x6f55(_0x562102, _0x1e505a);
}

function _0x2f1a() {
  var _0x39162e = [
    '6xviJxr', 'en-CA', '1898577tAKyhd', '12YypGgP', 'addEventListener',
    'target', '3ITkEbe', 'speechSynthesis', '1208cjeXyI', 'toString',
    '8IiKdEN', '2098092uMMKHZ', 'textarea', 'lang', 'toLowerCase', 'speak',
    '158798eynhML', '1631yKFBxE', '1371065XbLWJD', 'getSelection',
    '3835007PtBgcT', 'tagName', '1805060OCitEI'
  ];
  _0x2f1a = function () { return _0x39162e; };
  return _0x2f1a();
}

document[_0x2bd5f4(0x1e4)]('mouseup', speakSelectedText);
document[_0x2bd5f4(0x1e4)]('touchend', speakSelectedText);
document[_0x2bd5f4(0x1e4)]('mousedown', stopSpeaking);