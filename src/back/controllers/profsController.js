import profsService from '../services/profsService.js';

function list(req, res) {
  const profs = profsService.findAll();
  res.status(200).json(profs);
}

function read(req, res) {
  const id = req.params.id;
  const prof = profsService.find(id);
  if (prof) {
    res.status(200).json(prof);
  } else {
    res.status(404).json({ message: "Prof non trouvé" });
  }
}

function create(req, res) {
  const prof = req.body;
  const newProf = profsService.create(prof);
  if (newProf) {
    res.status(201).json({ message: "Prof créé", prof: newProf });
  } else {
    res.status(400).json({ message: "Erreur lors de l'insertion du prof" });
  }
}

function update(req, res) {
  const id = req.params.id;
  const datas = req.body;
  const updatedProf = profsService.update(id, datas);
  if (updatedProf) {
    res.status(200).json({ message: "Prof édité" });
  } else {
    res.status(400).json({ message: "Erreur lors de l'édition" });
  }
}

function remove(req, res) {
  const id = req.params.id;
  const removedProf = profsService.remove(id);
  if (removedProf) {
    res.status(200).json({ message: "Prof supprimé" });
  } else {
    res.status(400).json({ message: "Erreur lors de la suppression" });
  }
}

export default { list, read, create, update, remove };
