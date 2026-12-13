#!/bin/sh
# dump compacto: corta enunciado e alternativas longas
PYTHONIOENCODING=utf-8 python dump.py "$@" | sed -E 's/ ASSEMBLEIA LEGISLATIVA DO ESTADO.*//; s/ 000000−PG.*//' | awk '{ if (substr($0,1,3)!="###" && length($0)>600) print substr($0,1,600) "…"; else print }'
