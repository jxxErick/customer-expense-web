import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <h1>Um painel para as duas APIs</h1>
      <p class="muted">
        Cadastro de clientes com endereço pelo CEP e divisão de despesas em grupo, cada um no seu back-end Spring Boot.
      </p>
    </section>

    <div class="grid two">
      <a class="card link-card cupom" routerLink="/customers">
        <h2>Clientes <span class="pill">customer-api · :8080</span></h2>
        <ul class="itens">
          <li>Cadastro com CEP</li>
          <li>Histórico de alterações</li>
          <li>Detecção de duplicados</li>
          <li>Mesclagem</li>
        </ul>
        <div class="rodape"><span class="abrir">Abrir clientes</span></div>
      </a>
      <a class="card link-card cupom" routerLink="/groups">
        <h2>Grupos de despesas <span class="pill">expense-split-api · :8081</span></h2>
        <ul class="itens">
          <li>Despesas divididas</li>
          <li>Saldos e dívidas simplificadas</li>
          <li>"Quitar tudo"</li>
          <li>Relatório e atividades</li>
        </ul>
        <div class="rodape"><span class="abrir">Abrir grupos</span></div>
      </a>
    </div>
  `,
})
export class HomeComponent {}
