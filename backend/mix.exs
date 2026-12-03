defmodule InstituteCommanderEliteBackend.MixProject do
  use Mix.Project

  def project do
    [
      app: :institute_commander_elite_backend,
      version: "1.0.2",
      elixir: "~> 1.14",
      start_permanent: Mix.env() == :prod,
      deps: []
    ]
  end

  def application do
    [
      extra_applications: [:logger],
      mod: {InstituteCommanderEliteBackend.Application, []}
    ]
  end
end
