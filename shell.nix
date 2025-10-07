{pkgs ? import <nixpkgs> {}}:
pkgs.mkShell {
  packages = with pkgs; [
    nodejs
    bun
    deno
    eslint
    eslint_d
    prettier
    prettierd
    typescript-go
  ];
  shellHook = ''
    echo "Welcome to JavaScript dev shell"
    node -v
    bun --version
    deno --version
  '';
}
