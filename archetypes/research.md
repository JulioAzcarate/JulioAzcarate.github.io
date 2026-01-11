---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
draft: true
description: "Breve descripción de la investigación"
params:
  doi: ""
  journal: ""
  status: "Published" # Published, In Review, Working Paper
  pdf_url: ""
---
