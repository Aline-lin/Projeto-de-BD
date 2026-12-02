create database ianuaria;
use ianuaria;

create table usuario(
usu_id int primary key auto_increment not null,
email varchar(50) not null,
usu_nome varchar(12) not null,
senha tinyint(8)not null
);

create table form(
for_id int primary key auto_increment not null,
for_nome varchar(40) not null,
artista varchar(60) not null,
datalanc date not null,
duracao decimal(4,2) not null,
genero varchar(15) not null
);
