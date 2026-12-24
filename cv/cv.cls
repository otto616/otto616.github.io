% One-page CV shared by the English, Catalan and Spanish versions.
% Section titles stand in a narrow left column and the content in a wide right one.
\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{cv}[2026/12/24 One-page CV]
\LoadClass[10pt,a4paper]{article}

\RequirePackage[a4paper,left=17mm,right=17mm,top=15mm,bottom=12mm]{geometry}
\RequirePackage{fontspec}
\RequirePackage{xcolor}
\RequirePackage{enumitem}
\RequirePackage{microtype}
\RequirePackage[hidelinks]{hyperref}

\setmainfont{SourceSans3}[
  Path=fonts/, Extension=.ttf,
  UprightFont=*-Regular, BoldFont=*-Semibold]
\newfontface\heavy{SourceSans3-Bold}[Path=fonts/, Extension=.ttf]

\definecolor{ink}{HTML}{14172B}
\definecolor{accent}{HTML}{1A35D6}
\definecolor{muted}{HTML}{565B72}
\definecolor{rule}{HTML}{C9CDDC}

\pagestyle{empty}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\raggedright
\hyphenpenalty=10000
\color{ink}

\newlength{\side}\setlength{\side}{31mm}
\newlength{\body}\setlength{\body}{\dimexpr\textwidth-\side\relax}

\setlist[itemize]{leftmargin=10pt,labelsep=4.5pt,topsep=3.5pt,itemsep=1pt,parsep=0pt,partopsep=0pt,
  label={\color{accent}\textbullet}}

\newcommand{\link}[2]{\href{#1}{\color{accent}#2}}

% \cvheader{name}{role}{contact lines, separated by \\}
\newcommand{\cvheader}[3]{%
  \begin{minipage}[b]{0.62\textwidth}\raggedright
    {\heavy\fontsize{28}{30}\selectfont #1\par}\vspace{5pt}%
    {\fontsize{13}{16}\selectfont\color{accent}\bfseries #2\par}
  \end{minipage}\hfill
  \begin{minipage}[b]{0.36\textwidth}\raggedleft\fontsize{9.5}{13}\selectfont #3\end{minipage}\par
  \vspace{4pt}}

\newenvironment{cvsection}[1]{%
  \vspace{11pt}{\color{rule}\hrule height 0.6pt}\vspace{10pt}%
  \begin{minipage}[t]{\side}\raggedright\bfseries\fontsize{11}{13.5}\selectfont\leavevmode\color{accent}#1\end{minipage}%
  \begin{minipage}[t]{\body}\raggedright\fontsize{10}{13}\selectfont}{\end{minipage}\par}

% \entry{title}{organisation}{dates}
\newcommand{\entry}[3]{%
  \begin{minipage}[t]{0.75\linewidth}\raggedright{\fontsize{11}{13.5}\selectfont\textbf{#1}}\\\textcolor{muted}{#2}\end{minipage}\hfill
  \begin{minipage}[t]{0.245\linewidth}\raggedleft\textcolor{muted}{#3}\end{minipage}\par}
\newcommand{\gap}{\par\vspace{8.5pt}}

% \skill{group}{items}
\newcommand{\skill}[2]{\makebox[28mm][l]{\textbf{#1}}\begin{minipage}[t]{\dimexpr\linewidth-28mm\relax}\raggedright #2\end{minipage}\par\vspace{2pt}}

% \job{title}{organisation}{dates}: a job on one line, without details
\newcommand{\job}[3]{\textbf{#1}, \textcolor{muted}{#2}\hfill\textcolor{muted}{#3}\par\vspace{2pt}}
