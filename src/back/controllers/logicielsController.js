import logicielsService from '../services/logicielsService.js';

function list(req, res) {
  const logiciels = logicielsService.findAll();
  res.status(200).json(logiciels);
}

function read(req, res) {
  const id = req.params.id;
  const logiciel = logicielsService.find(id);
  if (logiciel) {
    res.status(200).json(logiciel);
  } else {
    res.status(404).json({ message: "Logiciel non trouvé" });
  }
}

function create(req, res) {
  const logiciel = req.body;
  const newLogiciel = logicielsService.create(logiciel);
  if (newLogiciel) {
    res.status(201).json({ message: "Logiciel créé", logiciel: newLogiciel });
  } else {
    res.status(400).json({ message: "Erreur lors de l'insertion du logiciel" });
  }
}

function update(req, res) {
  const id = req.params.id;
  const datas = req.body;
  const updatedLogiciel = logicielsService.update(id, datas);
  if (updatedLogiciel) {
    res.status(200).json({ message: "Logiciel édité" });
  } else {
    res.status(400).json({ message: "Erreur lors de l'édition" });
  }
}

function remove(req, res) {
  const id = req.params.id;
  const removedLogiciel = logicielsService.remove(id);
  if (removedLogiciel) {
    res.status(200).json({ message: "Logiciel supprimé" });
  } else {
    res.status(400).json({ message: "Erreur lors de la suppression" });
  }
}

export default { list, read, create, update, remove };
