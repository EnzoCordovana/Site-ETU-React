import liensService from '../services/liensService.js';

function list(req, res){
    const liens = liensService.findAll();
    res.status(200).json(liens);
}

function read(req, res){
  const id = req.params.id;
  const lien = liensService.find(id);
  if (lien){
    res.status(200).json(lien);
  }
  else {
    res.status(404).json({message: "Lien non trouvé"});
  }
}

function create (req, res){
  const lien = req.body;
  const newLien = liensService.create(lien);
  if (newLien){
    res.status(201).json({message: "Lien créé", lien: newLien});
  }
  else {
    res.status(400).json({message: "Erreur lors de l'insertion du lien"});
  }
}

function update(req, res) {
  const id = req.params.id;
  const datas = req.body;
  const updatedLien = liensService.update(id, datas);
  if (updatedLien) {
    res.status(200).json({ message: "Lien édité" });
  } else {
    res.status(400).json({ message: "Erreur lors de l'édition" });
  }
}

function remove(req, res) {
  const id = req.params.id;
  const removedLien = liensService.remove(id);
  if (removedLien) {
    res.status(200).json({ message: "Lien supprimé" });
  } else {
    res.status(400).json({ message: "Erreur lors de la suppression" });
  }
}

export default { list, read, create, update, remove };
