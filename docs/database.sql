
CREATE TABLE IF NOT EXISTS Professor (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    senha TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Turma (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    professorId INTEGER NOT NULL,
    FOREIGN KEY (professorId) REFERENCES Professor(id)
);

CREATE TABLE IF NOT EXISTS Atividade (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    descricao TEXT NOT NULL,
    turmaId INTEGER NOT NULL,
    FOREIGN KEY (turmaId) REFERENCES Turma(id)
);


INSERT INTO Professor (nome, email, senha) VALUES ('Professor A', 'profA@email.com', '123');
INSERT INTO Professor (nome, email, senha) VALUES ('Professor B', 'profB@email.com', '456');
INSERT INTO Professor (nome, email, senha) VALUES ('Professor C', 'profC@email.com', '789');

INSERT INTO Turma (nome, professorId) VALUES ('Turma 101', 1);
INSERT INTO Turma (nome, professorId) VALUES ('Turma 102', 1);
INSERT INTO Turma (nome, professorId) VALUES ('Turma 201', 2);
INSERT INTO Turma (nome, professorId) VALUES ('Turma 202', 2);
INSERT INTO Turma (nome, professorId) VALUES ('Turma 301', 3);

INSERT INTO Atividade (descricao, turmaId) VALUES ('Atividade 1 - Turma 101', 1);
INSERT INTO Atividade (descricao, turmaId) VALUES ('Atividade 2 - Turma 101', 1);
INSERT INTO Atividade (descricao, turmaId) VALUES ('Atividade 1 - Turma 102', 2);
INSERT INTO Atividade (descricao, turmaId) VALUES ('Atividade 1 - Turma 201', 3);
INSERT INTO Atividade (descricao, turmaId) VALUES ('Atividade 2 - Turma 201', 3);
INSERT INTO Atividade (descricao, turmaId) VALUES ('Atividade 3 - Turma 201', 3);

