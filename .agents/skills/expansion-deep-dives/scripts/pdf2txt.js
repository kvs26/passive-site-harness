// macOS only. osascript -l JavaScript pdf2txt.js <in.pdf> <out.txt>
// Extracts text per page with PDFKit; pages with no text layer are OCR'd with Vision.
ObjC.import('Quartz');
ObjC.import('Foundation');
ObjC.import('AppKit');
ObjC.import('Vision');

function ocrPage(page) {
  const b = page.boundsForBox(0);
  const img = page.thumbnailOfSize$forBox($.NSMakeSize(b.size.width * 3, b.size.height * 3), 0);
  const rep = $.NSBitmapImageRep.imageRepWithData(img.TIFFRepresentation);
  const req = $.VNRecognizeTextRequest.alloc.init;
  req.recognitionLevel = 0;
  const h = $.VNImageRequestHandler.alloc.initWithCGImageOptions(rep.CGImage, $({}));
  h.performRequestsError($([req]), null);
  const res = req.results;
  const lines = [];
  for (let i = 0; i < res.count; i++) lines.push(ObjC.unwrap(res.objectAtIndex(i).topCandidates(1).objectAtIndex(0).string));
  return lines.join('\n');
}

function run(argv) {
  const doc = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(argv[0]));
  if (!doc.js) return 'ERROR cannot open PDF';
  const n = doc.pageCount;
  let s = '', ocr = 0;
  for (let i = 0; i < n; i++) {
    const page = doc.pageAtIndex(i);
    let t = ObjC.unwrap(page.string) || '';
    if (t.trim().length < 20) { t = ocrPage(page); ocr++; }
    s += '\n=====PAGE ' + (i + 1) + '=====\n' + t;
  }
  $(s).writeToFileAtomicallyEncodingError(argv[1], true, $.NSUTF8StringEncoding, null);
  return 'pages ' + n + ' ocr ' + ocr + ' chars ' + s.length;
}
