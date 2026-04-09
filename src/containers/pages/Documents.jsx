import { useEffect, useState } from "react";
import Layout from "../../hocs/Layout";
import "./Documents.css";

const sections = [
    { id: "overview", label: "Overview" },
    { id: "architecture", label: "Architecture" },
    { id: "protocol-flow", label: "Protocol Flow" },
    { id: "roles", label: "Roles" },
    { id: "metrics", label: "Metrics" },
    { id: "events", label: "Events" },
    { id: "commands", label: "Commands" },
    { id: "tests", label: "Tests" },
    
];

const contractCards = [
    {
        title: "Tether.sol",
        subtitle: "OpenZeppelin ERC20 Token",
        badge: "ERC-20",
        color: "cyan",
        description:
            "Representa el mUSDT que el usuario deposita. Ahora hereda ERC20 de OpenZeppelin, asi que usa una implementacion estandar de industria para balances, transfer y allowances.",
    },
    {
        title: "URI.sol",
        subtitle: "OpenZeppelin Reward Token",
        badge: "ERC-20",
        color: "green",
        description:
            "Representa la recompensa del protocolo. Tambien hereda ERC20 de OpenZeppelin y reparte URI a quienes tienen stake activo cuando el reward admin ejecuta issueTokens.",
    },
    {
        title: "DecentralBank.sol",
        subtitle: "Core Protocol",
        badge: "Core",
        color: "purple",
        description:
            "Custodia deposits, calcula recompensas, mantiene roles, emite eventos y expone metricas on-chain como TVL y rewards issued. Es el contrato que orquesta a los dos ERC20 estandar.",
    },
];

const flowSteps = [
    {
        step: "01",
        title: "Approve",
        subtitle: "ERC-20 Authorization",
        body: "El usuario autoriza al contrato para mover cierta cantidad de mUSDT desde su wallet. Sin approve, el deposit revierte.",
        code: "mUSDT.approve(bankAddress, amount)",
        color: "cyan",
    },
    {
        step: "02",
        title: "Deposit",
        subtitle: "Capital Lock",
        body: "El banco toma esos mUSDT, actualiza stakingBalance y aumenta el TVL del protocolo. El capital queda custodiado en el contrato.",
        code: "bank.depositTokens(amount)",
        color: "green",
    },
    {
        step: "03",
        title: "Reward",
        subtitle: "URI Distribution",
        body: "El reward admin ejecuta issueTokens() y el protocolo reparte URI proporcional al stake activo de cada usuario.",
        code: "bank.issueTokens()",
        color: "amber",
    },
    {
        step: "04",
        title: "Withdraw",
        subtitle: "Capital Release",
        body: "El usuario retira su mUSDT y el stake vuelve a cero. Los URI ganados se quedan en su wallet permanentemente.",
        code: "bank.unstakeTokens()",
        color: "purple",
    },
];

const roles = [
    {
        name: "Owner",
        badge: "Admin",
        color: "amber",
        permissions: ["Pausar el protocolo", "Asignar reward manager", "Operaciones sensibles", "Deploy y migracion"],
        restriction: "No deberia operar como usuario comun.",
    },
    {
        name: "Reward Manager",
        badge: "Operator",
        color: "green",
        permissions: ["Ejecutar issueTokens()", "Distribuir URI rewards", "Operar sin ser owner", "Gestionar el airdrop"],
        restriction: "No puede pausar ni reasignar roles.",
    },
    {
        name: "Staker",
        badge: "User",
        color: "cyan",
        permissions: ["Aprobar mUSDT", "Depositar stake", "Retirar capital", "Acumular URI rewards"],
        restriction: "Sin acceso a funciones administrativas.",
    },
];

const metricCards = [
    { title: "USDT Wallet", accent: "cyan", body: "Cuanto mUSDT tienes libre en tu wallet. Baja cuando depositas y sube cuando haces withdraw." },
    { title: "URI Rewards", accent: "green", body: "Cuanto URI has ganado. Estos tokens se quedan contigo incluso despues de retirar tu stake." },
    { title: "Your Stake", accent: "purple", body: "Cuanto mUSDT tienes bloqueado ahora mismo dentro del contrato." },
    { title: "Protocol TVL", accent: "amber", body: "Total Value Locked. Suma de todo el mUSDT depositado por todos los usuarios del protocolo." },
    { title: "Rewards Issued", accent: "pink", body: "Cantidad total de URI repartida por el protocolo desde el deploy actual." },
    { title: "Protocol Status", accent: "cyan", body: "Muestra si el protocolo esta Active o Paused. Si esta pausado, ciertas acciones quedan bloqueadas." },
];

const eventCards = [
    {
        name: "TokensDeposited",
        signature: "event TokensDeposited(address indexed user, uint amount)",
        color: "green",
        body: "Se emite cuando una wallet deposita mUSDT. Cuenta la historia exacta del momento en que el capital entro al protocolo.",
        log: "user: 0x3f8...a1c  amount: 9000000000000000000",
    },
    {
        name: "TokensUnstaked",
        signature: "event TokensUnstaked(address indexed user, uint amount)",
        color: "amber",
        body: "Se emite cuando una wallet retira su stake. Sirve para auditar cuando el capital salio del protocolo.",
        log: "user: 0x3f8...a1c  amount: 9000000000000000000",
    },
    {
        name: "RewardIssued",
        signature: "event RewardIssued(address indexed user, uint amount)",
        color: "purple",
        body: "Se emite cuando el protocolo reparte URI. Es la prueba on-chain de que una recompensa fue entregada.",
        log: "user: 0x3f8...a1c  amount: 1000000000000000000",
    },
];

const commands = [
    { cmd: "npm install", desc: "Instala dependencias" },
    { cmd: "truffle migrate --reset", desc: "Despliega contratos en Ganache" },
    { cmd: "npm start", desc: "Inicia el frontend React" },
    { cmd: "truffle test .\\test\\uridiumFinance.tests.js", desc: "Ejecuta la suite de tests" },
];

const tests = [
    { label: "Deploy", body: "Se despliegan correctamente los contratos OpenZeppelin ERC20 y el banco arranca con reward manager valido." },
    { label: "Access", body: "Solo el owner puede asignar un nuevo reward manager. El resto recibe revert." },
    { label: "Happy Path", body: "El cliente puede depositar, recibir recompensas y retirar su capital sin errores." },
    { label: "Guards", body: "El protocolo rechaza staking en cero y rechaza retiros sin stake activo." },
    { label: "Rewards", body: "Las recompensas se calculan en funcion del stake real registrado en el contrato, compilando con solc 0.8.20." },
];

const demoSteps = [
    { title: "Setup", body: "Abrir Ganache y verificar que la red local este en http://127.0.0.1:7545 con chain id 5777." },
    { title: "MetaMask", body: "Abrir MetaMask y conectarse a la red local de Ganache." },
    { title: "Login", body: "Entrar con la cuenta cliente para ver 100 mUSDT en la wallet." },
    { title: "Stake", body: "Depositar 9 mUSDT desde la pantalla de staking." },
    { title: "Airdrop", body: "Cambiar a la cuenta owner o reward manager y ejecutar Airdrop." },
    { title: "Reward", body: "Volver a la cuenta cliente y mostrar que ahora tiene 1 URI." },
    { title: "Withdraw", body: "Ejecutar Withdraw y demostrar que el usuario recupera sus 9 mUSDT pero conserva su URI." },
    { title: "Verify", body: "Mostrar dashboard on-chain, activity feed y tests pasando en terminal." },
];

const audienceCards = [
    {
        label: "Para recruiters",
        color: "cyan",
        text: "Muestra dominio full-stack: contratos, testing, seguridad, docs y demo en vivo. Incluye migracion desde tokens educativos a OpenZeppelin ERC20.",
    },
    {
        label: "Para devs",
        color: "green",
        text: "Todo reproducible: contratos, flujos, eventos y comandos listos para deploy en Ganache local, usando estandares ERC20 de industria.",
    },
];

const stats = [
    { value: "3", label: "Smart Contracts" },
    { value: "10", label: "Test Cases" },
    { value: "3", label: "On-chain Events" },
    { value: "100%", label: "Tests Passing" },
];

function SectionHeader({ tag, tagClass, title, body }) {
    return (
        <div className="docs-section-header">
            <span className={`docs-tag ${tagClass}`}>{tag}</span>
            <h2>{title}</h2>
            <p>{body}</p>
        </div>
    );
}

const Documents = () => {
    const [activeSection, setActiveSection] = useState("overview");
    const [copied, setCopied] = useState(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: "-20% 0px -55% 0px" }
        );

        sections.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    const handleCopy = (text, key) => {
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(text);
        setCopied(key);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <Layout>
            <div className="docs-page">
                <section className="docs-hero">
                    <div className="docs-orb docs-orb-cyan" />
                    <div className="docs-orb docs-orb-green" />
                    <div className="docs-orb docs-orb-purple" />

                    <div className="docs-shell">
                        <div className="docs-hero-badge">
                            <span className="docs-hero-badge-chip">Live on Ganache</span>
                            <span>Solidity · Truffle · React · MetaMask</span>
                        </div>

                        <div className="docs-hero-grid">
                            <div className="docs-hero-copy">
                                <h1>
                                    <span>Uridium</span>
                                    <span className="docs-glow">DeFi Staking</span>
                                    <span>Protocol</span>
                                </h1>
                                <p>
                                    dApp educativa de staking construida con Solidity, Truffle y React. Deposita mUSDT,
                                    acumula URI rewards y retira tu capital con transparencia on-chain.
                                </p>

                                <div className="docs-pill-row">
                                    {["Solidity", "Truffle", "Ganache", "MetaMask", "React", "ERC-20", "Web3.js"].map((item) => (
                                        <span key={item} className="docs-pill">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="docs-audience-grid">
                                {audienceCards.map((card) => (
                                    <article key={card.label} className={`docs-audience-card docs-accent-${card.color}`}>
                                        <p className="docs-audience-label">{card.label}</p>
                                        <p>{card.text}</p>
                                    </article>
                                ))}
                            </div>
                        </div>

                        <div className="docs-hero-stats">
                            {stats.map((item) => (
                                <div key={item.label} className="docs-stat">
                                    <p className="docs-stat-value">{item.value}</p>
                                    <p className="docs-stat-label">{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <nav className="docs-sticky-nav">
                    <div className="docs-shell docs-sticky-nav-inner">
                        {sections.map((section) => (
                            <a key={section.id} href={`#${section.id}`} className={`docs-nav-pill${activeSection === section.id ? " active" : ""}`}>
                                {section.label}
                            </a>
                        ))}
                    </div>
                </nav>

                <main className="docs-shell docs-content">
                    <section id="overview" className="docs-card docs-card-highlight">
                        <div className="docs-overview-grid">
                            <div>
                                <SectionHeader
                                    tag="Overview"
                                    tagClass="docs-tag-cyan"
                                    title="Que es Uridium?"
                                    body="Uridium es una dApp educativa de staking sobre Ethereum local. El usuario deposita mUSDT, el protocolo registra ese stake on-chain y un reward admin reparte URI tokens como incentivo. La version actual ya usa ERC20 estandar de OpenZeppelin y compila con solc 0.8.20."
                                />
                            </div>
                            <div className="docs-feature-grid">
                                {[
                                    { label: "Deposit", sub: "Lock mUSDT in bank" },
                                    { label: "Earn", sub: "Receive URI rewards" },
                                    { label: "Withdraw", sub: "Unlock your capital" },
                                    { label: "On-chain", sub: "Full transparency" },
                                ].map((feature) => (
                                    <article key={feature.label} className="docs-feature-card">
                                        <div className="docs-feature-dot" />
                                        <p className="docs-feature-label">{feature.label}</p>
                                        <p className="docs-feature-sub">{feature.sub}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section id="architecture" className="docs-card">
                        <SectionHeader tag="Architecture" tagClass="docs-tag-purple" title="Smart Contracts" body="Tres contratos con responsabilidades claras. El protocolo migro desde tokens manuales a tokens ERC20 estandar basados en OpenZeppelin, lo que mejora seguridad, mantenimiento y credibilidad tecnica." />
                        <div className="docs-grid docs-grid-3">
                            {contractCards.map((card) => (
                                <article key={card.title} className={`docs-contract-card docs-accent-${card.color}`}>
                                    <div className="docs-contract-top">
                                        <span className="docs-contract-subtitle">{card.subtitle}</span>
                                        <span className={`docs-badge docs-badge-${card.color}`}>{card.badge}</span>
                                    </div>
                                    <h3>{card.title}</h3>
                                    <p>{card.description}</p>
                                </article>
                            ))}
                        </div>
                        <div className="docs-inline-note docs-accent-purple">
                            <code>OpenZeppelin ERC20 (Tether) -> transferFrom -> DecentralBank -> reward distribution -> OpenZeppelin ERC20 (URI)</code>
                        </div>
                    </section>

                    <section id="protocol-flow" className="docs-card">
                        <SectionHeader tag="Protocol Flow" tagClass="docs-tag-cyan" title="Del Approve al Reward" body="Cuatro pasos describen el ciclo completo de un stake." />
                        <div className="docs-stack">
                            {flowSteps.map((step) => (
                                <article key={step.step} className={`docs-flow-step docs-accent-${step.color}`}>
                                    <div className="docs-step-index">{step.step}</div>
                                    <div className="docs-step-body">
                                        <div className="docs-step-heading">
                                            <h3>{step.title}</h3>
                                            <span>{step.subtitle}</span>
                                        </div>
                                        <p>{step.body}</p>
                                        <code>{step.code}</code>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section id="roles" className="docs-card">
                        <SectionHeader tag="Roles" tagClass="docs-tag-amber" title="Quien puede hacer que" body="Sistema de roles on-chain que define permisos de forma inmutable." />
                        <div className="docs-grid docs-grid-3">
                            {roles.map((role) => (
                                <article key={role.name} className="docs-role-card">
                                    <div className="docs-role-top">
                                        <h3>{role.name}</h3>
                                        <span className={`docs-badge docs-badge-${role.color}`}>{role.badge}</span>
                                    </div>
                                    <div className="docs-role-list">
                                        {role.permissions.map((permission) => (
                                            <p key={permission}>
                                                <span className={`docs-check docs-check-${role.color}`}>+</span>
                                                {permission}
                                            </p>
                                        ))}
                                    </div>
                                    <div className="docs-role-warning">{role.restriction}</div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section id="metrics" className="docs-card">
                        <SectionHeader tag="On-Chain Metrics" tagClass="docs-tag-green" title="Dashboard del Protocolo" body="Cada tarjeta del dashboard refleja datos leidos directamente desde la blockchain." />
                        <div className="docs-grid docs-grid-3">
                            {metricCards.map((metric) => (
                                <article key={metric.title} className={`docs-metric-card docs-accent-${metric.accent}`}>
                                    <div className="docs-metric-line" />
                                    <h3>{metric.title}</h3>
                                    <p>{metric.body}</p>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section id="events" className="docs-card">
                        <SectionHeader tag="Events" tagClass="docs-tag-purple" title="Activity Feed On-Chain" body="Los eventos son la fuente de verdad del protocolo. Cada accion importante queda registrada para siempre." />
                        <div className="docs-grid docs-grid-3">
                            {eventCards.map((eventCard) => (
                                <article key={eventCard.name} className="docs-event-card">
                                    <div className={`docs-event-head docs-accent-${eventCard.color}`}>
                                        <span>Solidity Event</span>
                                        <h3>{eventCard.name}</h3>
                                    </div>
                                    <div className="docs-event-signature">
                                        <code>{eventCard.signature}</code>
                                    </div>
                                    <div className="docs-event-body">
                                        <p>{eventCard.body}</p>
                                        <div className={`docs-event-log docs-accent-${eventCard.color}`}>
                                            <code>{eventCard.log}</code>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section id="commands" className="docs-card">
                        <SectionHeader tag="Commands" tagClass="docs-tag-cyan" title="Como levantar el proyecto" body="Cuatro comandos para tener todo funcionando en local." />
                        <div className="docs-stack">
                            {commands.map((command, index) => (
                                <div key={command.cmd} className="docs-command-row">
                                    <span className="docs-command-index">{String(index + 1).padStart(2, "0")}</span>
                                    <code className="docs-command-code">{command.cmd}</code>
                                    <span className="docs-command-desc">{command.desc}</span>
                                    <button className={`docs-copy-btn${copied === command.cmd ? " copied" : ""}`} onClick={() => handleCopy(command.cmd, command.cmd)}>
                                        {copied === command.cmd ? "Copied" : "Copy"}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="tests" className="docs-card">
                        <SectionHeader tag="Tests" tagClass="docs-tag-green" title="Suite Automatizada" body="La suite valida deploy, permisos, happy path y guard clauses del protocolo despues de la migracion a OpenZeppelin ERC20 y solc 0.8.20." />
                        <div className="docs-terminal">
                            <div className="docs-terminal-bar">
                                <span />
                                <span />
                                <span />
                                <code>truffle test</code>
                            </div>
                            <div className="docs-terminal-body">
                                {tests.map((test) => (
                                    <article key={test.label} className="docs-test-item">
                                        <div className="docs-test-check">+</div>
                                        <div>
                                            <p className="docs-test-label">{test.label}</p>
                                            <p className="docs-test-body">{test.body}</p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                        <p className="docs-test-summary">10 passing</p>
                    </section>

                </main>

                <footer className="docs-footer">
                    <p>Uridium Protocol · Documentacion tecnica · Construido con Solidity, Truffle y React</p>
                </footer>
            </div>
        </Layout>
    );
};

export default Documents;
