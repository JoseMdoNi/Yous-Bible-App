-- a4 (una persona con un account) scrive una nota: ecco chi riesce a vederla.

-- Prove dei permessi, su un database vuoto con persone inventate.
-- as_user() cambia persona, ok() controlla un risultato, fails() controlla che un comando venga rifiutato.

insert into verse_marks (version, usfm, chapter, verse, color, note) values ('TST', 'JHN', 3, 16, 'giallo', 'la mia nota');
select ok((select count(*) from verse_marks) = 1, 'a4 vede la sua sottolineatura');
select fails($$ insert into verse_marks (user_id, version, usfm, chapter, verse) values ('00000000-0000-0000-0000-0000000000b1', 'TST', 'JHN', 3, 17) $$, 'non si scrive a nome di un altro');
select fails($$ insert into verse_marks (version, usfm, chapter, verse, color) values ('TST', 'JHN', 3, 18, 'viola') $$, 'solo i colori previsti');
select as_user('00000000-0000-0000-0000-0000000000b1');
select ok((select count(*) from verse_marks) = 0, 'b1 non vede le note di a4');
update verse_marks set note = 'x';
delete from verse_marks;
select as_user('00000000-0000-0000-0000-00000000000a');
select ok((select count(*) from verse_marks) = 0, 'nemmeno l''admin legge le note personali');
select as_user(null);
select fails('select * from verse_marks', 'anon non legge le note');
select as_user('00000000-0000-0000-0000-0000000000a4');
select ok((select note from verse_marks) = 'la mia nota', 'gli altri non hanno toccato la nota di a4');
reset role;
