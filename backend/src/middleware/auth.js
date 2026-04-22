function verificarCargo(cargoPermitido) {
  return (req, res, next) => {
    const cargo = req.headers.cargo;

    if (cargo !== cargoPermitido) {
      return res.status(403).json({
        error: 'Acesso negado'
      });
    }

    next();
  };
}

module.exports = verificarCargo;