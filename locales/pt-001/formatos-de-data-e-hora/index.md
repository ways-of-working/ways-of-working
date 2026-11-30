# Formas de trabalhar para formatos de data e hora

Frequentemente trabalhamos com equipes do mundo todo e frequentemente lidamos com datas e horários. Na comunicação técnica, preferimos formas de trabalhar que sejam eficazes no mundo inteiro e também para quem usa computadores.

Para formatos de data, prefira os formatos ordenáveis do padrão ISO aos formatos não padronizados e não ordenáveis. Exemplo: prefira o formato de data "AAAA-MM-DD" à convenção dos EUA "M/D 'AA".

Para formatos de hora, prefira os formatos de 24 horas do padrão ISO aos formatos não padronizados de 12 horas. Exemplo: prefira "14:00" a "2:00 p.m." ou "2pm" ou "duas horas".

Para formatos de fuso horário, prefira usar abreviações a omiti-las. Exemplo: prefira "10:00 ET" (significando fuso horário do Leste dos EUA) a "10:00" (sem fuso horário).

Para fusos horários que às vezes usam horário de verão, prefira usar a zona resumida em vez da zona de horário de verão ou da zona de horário padrão. Exemplo: prefira "ET" (significando Eastern Time) a "EDT" (significando Eastern Daylight Time) ou "EST" (significando Eastern Standard Time).

Para formatos de data e hora em logs, prefira o horário Zulu ao horário local; por exemplo, prefira "10:00:00Z" a "10:00:00 ET". Há algumas exceções, em que é importante usar formatos de log em horário local.
