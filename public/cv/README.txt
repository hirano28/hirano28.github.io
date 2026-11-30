Currículos baixados pelo botão "Baixar CV" do header, conforme o idioma da página:

  edson-hirano-cv-pt.pdf  -> português
  edson-hirano-cv.pdf     -> inglês

Os dois são gerados por tools/cv/build_cv.py (o conteúdo fica no próprio script):

  pip install playwright && playwright install chromium
  python3 tools/cv/build_cv.py public/cv
