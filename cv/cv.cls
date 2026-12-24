% One-page CV shared by the English, Catalan and Spanish versions.
\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{cv}[2026/12/24 One-page CV]
\LoadClass[10pt,a4paper]{article}

\RequirePackage[a4paper,margin=17mm,top=14mm,bottom=12mm]{geometry}
\RequirePackage{fontspec}
\RequirePackage{xcolor}
\RequirePackage{enumitem}
\RequirePackage{titlesec}
\RequirePackage{microtype}
\RequirePackage[hidelinks]{hyperref}

\setmainfont{SchibstedGrotesk}[
  Path=fonts/, Extension=.ttf,
  UprightFont=*-Regular, BoldFont=*-Bold]

\definecolor{plum}{HTML}{2B1530}
\definecolor{cobalt}{HTML}{2440C4}
\definecolor{muted}{HTML}{665069}

\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\raggedright
\hyphenpenalty=10000
\color{plum}

\titleformat{\section}{\fontsize{12.5}{15}\selectfont\bfseries\color{cobalt}}{}{0pt}{}
\titlespacing*{\section}{0pt}{11pt}{3pt}

\setlist[itemize]{leftmargin=11pt,labelsep=5pt,topsep=1.5pt,itemsep=1pt,parsep=0pt,partopsep=0pt,label=\textbullet}

\newcommand{\link}[2]{\href{#1}{\color{cobalt}#2}}

% \cvname{name}{role}
\newcommand{\cvname}[2]{%
  {\fontsize{25}{28}\selectfont\bfseries #1\par}\vspace{2pt}%
  {\fontsize{12}{15}\selectfont #2\par}\vspace{5pt}}

% \entry{title}{organisation}{dates}
\newcommand{\entry}[3]{%
  \vspace{3pt}%
  \begin{minipage}[t]{0.76\linewidth}\raggedright\textbf{#1}, #2\end{minipage}\hfill
  \mbox{\textcolor{muted}{#3}}\par}

% \skill{group}{items}
\newcommand{\skill}[2]{\textbf{#1:} #2\par\vspace{1pt}}
