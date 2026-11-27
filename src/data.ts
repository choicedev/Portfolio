import { ArchLayer, Experience, GitCommit, Project, SkillGroup } from './types';

// Todo o conteúdo do site fica aqui. Fonte: LinkedIn + GitHub (nov/2026).
// Backup do conteúdo original: ../Portfolio-backup-20261127/DADOS-PESSOAIS.md
export const profile = {
  name: 'Fabricio Zamora',
  nickname: 'Choice',
  role: 'Desenvolvedor Android',
  headline: 'Kotlin & Java · Jetpack Compose · MVVM / Clean Architecture',
  location: 'São Bernardo do Campo, SP',
  workModes: 'Presencial · Híbrido · Remoto',
  tagline: 'Fazendo apps com café e código ☕',
  pitch:
    'Construo e evoluo aplicativos Android corporativos (B2B) de missão crítica, com foco em estabilidade, boa arquitetura e código sustentável.',
  available: true,
  avatar: '/avatar.jpg', // cópia da foto do LinkedIn: trocou lá, troque este arquivo também
  url: 'https://portfolio-choice.vercel.app/',
  links: {
    github: 'https://github.com/choicedev/',
    linkedin: 'https://www.linkedin.com/in/fabriciozamora/',
    discord: 'https://discord.com/users/246904837508169728',
  },
};

export const highlights = [
  { value: '5+ anos', label: 'desenvolvendo apps Android nativos' },
  { value: 'B2B', label: 'app de missão crítica usado em campo por grandes empresas' },
  { value: 'Android 14 → 16', label: 'migrações de SDK conduzidas' },
];

export const about = {
  paragraphs: [
    'Sou desenvolvedor Android com mais de 4 anos construindo e evoluindo aplicações corporativas usadas em operações reais de campo: inspeções, checklists e fluxos de trabalho de grandes empresas.',
    'Participei da modernização de interfaces com Jetpack Compose, da refatoração de código legado e das migrações de SDK do Android 14 ao 16. Valorizo engenharia pragmática: entregas consistentes, alinhadas ao negócio, e soluções que mantêm o app saudável por muito tempo.',
  ],
  funFact: 'Fora do trabalho: desenvolvo plugins para Minecraft e transformei um projetor Android parado em servidor 24/7.',
  education: {
    course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    school: 'Universidade Metodista de São Paulo',
    period: '2021 – 2023',
  },
  pillars: [
    { title: 'Android nativo em produção', text: 'Kotlin e Java em bases consolidadas, novas features e suporte contínuo.' },
    { title: 'UI declarativa e legado', text: 'Interfaces responsivas em Jetpack Compose e manutenção de layouts XML.' },
    { title: 'Arquitetura e estado', text: 'MVVM, Clean Architecture, ViewModel, StateFlow e Coroutines.' },
    { title: 'Qualidade e plataforma', text: 'JUnit, Hilt, Room, AGP/Gradle e adequação às regras do Google Play.' },
  ],
};

export const experiences: Experience[] = [
  {
    title: 'Desenvolvedor Android',
    company: 'Namoa Digital',
    link: 'https://www.namoadigital.com/',
    period: 'Jul 2022 – Ago 2026',
    duration: '4 anos 2 meses',
    place: 'São Caetano do Sul · Híbrido',
    summary:
      'Desenvolvimento e evolução do app Android da Namoa, plataforma B2B de missão crítica para gestão de operações, inspeções e checklists em grandes corporações.',
    bullets: [
      'Modernização de interface: novas features e refatoração de layouts XML legados para Jetpack Compose, com componentes reutilizáveis.',
      'Arquitetura: Clean Architecture e MVVM com ViewModels e Hilt, isolando regras de negócio e viabilizando testes unitários.',
      'Compatibilidade: conduziu a atualização do projeto para Android 14, 15 e 16, além de ajustes em AGP e dependências para o Google Play Console.',
      'Qualidade: testes unitários com JUnit, análise de crash logs e consultas em PL/SQL para auditoria e integridade dos dados.',
      'Fluxo: Git Flow e cerimônias Scrum gerenciadas no Jira.',
    ],
    technologies: ['Kotlin', 'Java', 'Jetpack Compose', 'Hilt', 'MVVM', 'Clean Architecture', 'JUnit', 'PL/SQL', 'Gradle', 'Jira'],
  },
  {
    title: 'Estágio Desenvolvedor Android',
    company: 'MaxProcess',
    link: 'https://maxprocess.com.br/index.php/pt/',
    period: 'Jun 2021 – Jun 2022',
    duration: '1 ano 1 mês',
    place: 'Belo Horizonte · Remoto',
    summary: 'Desenvolvimento e sustentação de app Android nativo: criação de interfaces, correção de incidentes e novos recursos.',
    bullets: [
      'Telas e componentes com Jetpack Compose e XML, fiéis ao design.',
      'Consumo e teste de APIs REST com Postman.',
      'Correção de bugs, refatoração com foco em Clean Code e consultas em SQL Server.',
      'Scrum com demandas no Azure DevOps e versionamento via Git Flow.',
    ],
    technologies: ['Kotlin', 'Java', 'Jetpack Compose', 'SQL Server', 'Postman', 'Azure DevOps', 'Git Flow'],
  },
  {
    title: 'Auxiliar de T.I.',
    company: 'Sanit Engenharia',
    link: 'https://www.sanit.com.br/',
    period: 'Out 2019 – Fev 2021',
    duration: '1 ano 5 meses',
    place: 'São Paulo · Presencial',
    summary: 'Suporte técnico e sustentação da infraestrutura de TI corporativa.',
    bullets: [
      'Diagnóstico de incidentes de hardware, sistemas operacionais e rede.',
      'Manutenção e configuração de computadores, periféricos, redes e CFTV.',
      'Controle de acessos e suporte às ferramentas de produtividade.',
    ],
    technologies: [],
  },
];

export const projects: Project[] = [
  {
    title: 'WakeUp Planner',
    category: 'Android',
    featured: true,
    description:
      'App de alarme com Jetpack Compose e Material 3: alarmes recorrentes, som customizável, soneca, swipe to delete, notificações e vibração.',
    techStack: ['Kotlin', 'Compose', 'Clean Architecture', 'Hilt', 'Room', 'Coroutines/Flow', 'AlarmManager'],
    link: 'https://github.com/choicedev/ApplicationAlarm',
  },
  {
    title: 'VPS HomeLab',
    category: 'Infra',
    featured: true,
    description:
      'Projetor Android com 1 GB de RAM virou servidor 24/7: AdGuard Home, painel Nginx de telemetria, SSH só com chave, alertas no Discord e fita LED controlada por BLE com protocolo decodificado.',
    techStack: ['Android 12', 'Nginx', 'AdGuard', 'Shell', 'BLE', 'Engenharia reversa'],
    link: 'https://github.com/choicedev/vps-homelab',
    image: 'https://raw.githubusercontent.com/choicedev/vps-homelab/HEAD/docs/img/telemetria.png',
  },
  {
    title: 'Yummy Food',
    category: 'Android',
    description: 'App de delivery de comida construído a partir de um protótipo no Figma, com UI declarativa e Clean Architecture.',
    techStack: ['Kotlin', 'Compose', 'Clean Architecture', 'Hilt', 'Room'],
    link: 'https://github.com/choicedev/YummyFood',
  },
  {
    title: 'MonkeyFoodFork',
    category: 'Android',
    description: 'Busca e visualização de receitas consumindo a API Food2Fork, com cache local.',
    techStack: ['Kotlin', 'MVVM', 'Hilt', 'Room', 'Retrofit'],
    link: 'https://github.com/choicedev/MonkeyFoodFork',
  },
  {
    title: 'OSViewTracker',
    category: 'Android',
    description: 'Visualização e navegação em mapas com OpenStreetMap, em projeto modularizado por feature.',
    techStack: ['Kotlin', 'MVVM', 'Hilt', 'OpenStreetMap', 'Location Services'],
    link: 'https://github.com/choicedev/OSViewMap',
  },
  {
    title: 'Notes Application',
    category: 'Android',
    description: 'App de anotações para gerenciar notas rápidas, com persistência local e arquitetura MVVM.',
    techStack: ['Kotlin', 'MVVM', 'Hilt', 'Room'],
    link: 'https://github.com/choicedev/Notes-Application',
  },
];

// Resumo do "Modo recrutador"
export const recruiterSummary = {
  experience: '5+ anos com Android (4 anos em app B2B de missão crítica)',
  stack: ['Kotlin', 'Java', 'Jetpack Compose', 'MVVM', 'Clean Architecture', 'Hilt', 'Room', 'Retrofit', 'Coroutines/Flow', 'JUnit'],
  highlights: [
    'Migrou telas XML legadas para Jetpack Compose',
    'Conduziu a atualização do app para Android 14, 15 e 16',
    'Testes unitários, análise de crashes e PL/SQL para integridade de dados',
  ],
  education: 'Tecnólogo em ADS · Universidade Metodista de São Paulo',
};

// Trechos reais do WakeUp Planner (github.com/choicedev/ApplicationAlarm), resumidos com "// ..."
export const architecture: ArchLayer[] = [
  {
    name: 'UI',
    tech: 'Jetpack Compose',
    file: 'presentation/feature/home/HomeScreen.kt',
    role: 'Observa o estado e só desenha. Ações do usuário viram eventos para o ViewModel.',
    code: `@Composable
fun HomeScreen(
    modifier: Modifier,
    navController: NavHostController,
    viewModel: HomeViewModel = hiltViewModel()
) {
    val state by viewModel.state.collectAsState()
    // ...
    LazyColumn {
        items(state.listAlarms, key = { it.id!! }) { alarm ->
            AlarmCardItem(
                alarm = alarm,
                onCheckedChange = {
                    viewModel.onEvent(HomeUiEvent.UpdateAlarm(alarm.id!!, it))
                }
            )
        }
    }
}`,
  },
  {
    name: 'ViewModel',
    tech: 'Hilt · StateFlow',
    file: 'presentation/feature/home/HomeViewModel.kt',
    role: 'Recebe eventos, chama os casos de uso e expõe um único UiState imutável.',
    code: `@HiltViewModel
class HomeViewModel @Inject constructor(
    private val alarmUseCase: AlarmUseCase
) : BaseViewModel<HomeUiState, HomeUiEvent>(HomeUiState()) {

    private suspend fun getAllAlarms() {
        alarmUseCase.listAlarmUseCase(Unit)
            .onEach { result ->
                result.map { alarms ->
                    _state.update {
                        it.copy(listAlarms = alarms, isLoading = false)
                    }
                }
            }.launchIn(viewModelScope)
    }
}`,
  },
  {
    name: 'UseCase',
    tech: 'Domínio puro',
    file: 'domain/usecase/ListAlarmUseCase.kt',
    role: 'Uma regra de negócio por classe, sem dependência de Android.',
    code: `class ListAlarmUseCase constructor(
    private val repository: AlarmRepository
): UseCase<Unit, List<Alarm>> {

    override suspend operator fun invoke(input: Unit): Flow<IResult<List<Alarm>>> {
        return repository.getAlarms()
    }
}`,
  },
  {
    name: 'Repository',
    tech: 'Coroutines · Flow',
    file: 'data/repository/AlarmRepositoryImpl.kt',
    role: 'Implementa o contrato do domínio, mapeia entidade ↔ modelo e roda em Dispatchers.IO.',
    code: `class AlarmRepositoryImpl @Inject constructor(
    private val dao: AlarmDao,
    private val alarmScheduler: AlarmScheduler
) : AlarmRepository {

    override suspend fun getAlarms(): Flow<IResult<List<Alarm>>> {
        return flow {
            dao.getAlarms()
                .map { alarms -> alarms.map { it.toDomain() } }
                .catch { emit(failed(it)) }
                .collect { emit(success(it)) }
        }.flowOn(Dispatchers.IO)
    }
    // ...
}`,
  },
  {
    name: 'Room',
    tech: 'SQLite',
    file: 'data/dao/AlarmDao.kt',
    role: 'Persistência local. A consulta devolve um Flow, então a tela atualiza sozinha.',
    code: `@Dao
interface AlarmDao : BaseDao<AlarmEntity> {

    @Query("SELECT * FROM alarms ORDER BY hour, minute")
    fun getAlarms(): Flow<List<AlarmEntity>>

    @Query("SELECT * FROM alarms WHERE id = :alarmId")
    suspend fun getAlarmById(alarmId: Long): AlarmEntity?

    @Query("UPDATE alarms SET isActive = :isActive WHERE id = :alarmId")
    suspend fun updateActiveAlarm(alarmId: Long, isActive: Boolean)
}`,
  },
];

// Linha do tempo em formato "git log --graph" (mais recente primeiro).
// lane 0 = main, lane 1 = branch da experiência. experience = índice em `experiences`.
export const gitLog: GitCommit[] = [
  { hash: 'a7f3c21', kind: 'main', message: 'chore: aberto a novas oportunidades 🚀', refs: ['HEAD -> main'], date: 'nov 2026' },
  { hash: 'e91b0d4', kind: 'merge', message: "Merge branch 'namoa-digital'", date: 'ago 2026', experience: 0 },
  { hash: '5c2e8fa', kind: 'commit', message: 'build: suporte a Android 14, 15 e 16 (AGP/Gradle)', date: '' },
  { hash: '3d71a9e', kind: 'commit', message: 'test: testes unitários com JUnit', date: '' },
  { hash: 'b48f61c', kind: 'commit', message: 'refactor: migra telas XML para Jetpack Compose', date: '' },
  { hash: '0fa2c37', kind: 'commit', message: 'feat: Clean Architecture + MVVM com Hilt', date: '' },
  { hash: '7e6d215', kind: 'branch', message: 'feat: app B2B de inspeções e checklists', refs: ['namoa-digital'], date: 'jul 2022' },
  { hash: 'c13f9b8', kind: 'merge', message: "Merge branch 'estagio-maxprocess'", date: 'jun 2022', experience: 1 },
  { hash: '98ab4e0', kind: 'commit', message: 'fix: correção de bugs via Azure DevOps', date: '' },
  { hash: '2b5d7c3', kind: 'commit', message: 'feat: integração com APIs REST', date: '' },
  { hash: '6f0e1a2', kind: 'branch', message: 'feat: primeiras telas em Compose e XML', refs: ['estagio-maxprocess'], date: 'jun 2021' },
  { hash: 'd4c8e57', kind: 'main', message: 'docs: começa Tecnólogo em ADS na Metodista', date: 'fev 2021' },
  { hash: '1a9f3b6', kind: 'root', message: 'init: suporte e infraestrutura de TI', refs: ['sanit-engenharia'], date: 'out 2019', experience: 2 },
];

export const skillGroups: SkillGroup[] = [
  { category: 'Linguagens', skills: ['Kotlin', 'Java', 'SQL'] },
  { category: 'Android & UI', skills: ['Android SDK', 'Jetpack Compose', 'XML Views', 'Material 3', 'AlarmManager'] },
  { category: 'Arquitetura & Estado', skills: ['MVVM', 'MVP', 'Clean Architecture', 'Hilt', 'ViewModel', 'StateFlow', 'Coroutines'] },
  { category: 'Dados & APIs', skills: ['Retrofit', 'REST', 'Room', 'SQLite', 'Firebase', 'SQL Server', 'PL/SQL'] },
  { category: 'Qualidade & Build', skills: ['JUnit', 'Gradle / AGP', 'Google Play Console', 'Crash logs'] },
  { category: 'Ferramentas & Processo', skills: ['Android Studio', 'Git Flow', 'GitHub', 'Postman', 'Jira', 'Azure DevOps', 'Scrum'] },
];
