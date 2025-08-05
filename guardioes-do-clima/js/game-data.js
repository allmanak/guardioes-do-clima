// Dados do jogo
const gameData = {
    // Personagem João - Trabalhador do Terminal
    joao: {
        name: "João - Trabalhador do Terminal",
        avatar: "assets/images/joao.png",
        phases: [
            {
                id: 1,
                title: "Fumaça na Floresta",
                image: "assets/images/fase1.png",
                description: "João, durante seu turno no terminal portuário, percebe uma fumaça vinda da floresta próxima. Ele suspeita de uma queimada não autorizada, que pode prejudicar o ar e a biodiversidade local.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Ignorar a situação, pensando que não é sua responsabilidade",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "A queimada se alastra, causando prejuízos ambientais e possíveis sanções legais.",
                            learning: "Ignorar o problema pode gerar consequências graves. Todos têm responsabilidade na preservação ambiental. A comunicação ágil é essencial."
                        }
                    },
                    {
                        id: "B",
                        text: "Relatar imediatamente ao setor ambiental da empresa",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "O setor é acionado rapidamente e o incêndio é contido. O dano é minimizado.",
                            learning: "Excelente atitude! Sua ação rápida demonstra consciência ambiental e cuidado coletivo."
                        }
                    },
                    {
                        id: "C",
                        text: "Investigar sozinho para confirmar a origem da fumaça",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "João se expõe a risco e perde tempo que poderia ser decisivo.",
                            learning: "A intenção foi boa, mas situações de risco devem ser tratadas por equipes capacitadas. Segurança vem em primeiro lugar."
                        }
                    }
                ]
            },
            {
                id: 2,
                title: "Vazamento no Píer",
                image: "assets/images/fase2.png",
                description: "Durante a descarga de um navio, João nota um pequeno vazamento de óleo.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Tentar conter o vazamento com o que tiver à mão",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "Sem o material correto, o vazamento se espalha e contamina mais o ambiente.",
                            learning: "A boa intenção precisa vir com segurança. Vazamentos exigem ação técnica especializada."
                        }
                    },
                    {
                        id: "B",
                        text: "Avisar imediatamente a equipe de manutenção e segurança",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "A equipe chega com os equipamentos adequados, controlando o impacto.",
                            learning: "Decisão certeira! Atitude preventiva evita grandes danos."
                        }
                    },
                    {
                        id: "C",
                        text: "Deixar para depois, achando que é pequeno",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "O óleo alcança o solo e o riacho, provocando poluição e morte de peixes.",
                            learning: "Todo pequeno vazamento pode virar um grande problema. O tempo importa!"
                        }
                    }
                ]
            },
            {
                id: 3,
                title: "Descarte Irregular de Resíduos",
                image: "assets/images/fase3.png",
                description: "João observa colegas descartando resíduos de forma incorreta e jogando líquidos suspeitos em ralos.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Não dizer nada para evitar conflitos",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "A prática continua, causando contaminação e risco ambiental.",
                            learning: "O silêncio reforça comportamentos prejudiciais. Comunicação assertiva pode transformar."
                        }
                    },
                    {
                        id: "B",
                        text: "Conversar com os colegas e orientar sobre o descarte",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "Os colegas entendem os impactos e mudam de atitude.",
                            learning: "O diálogo é um instrumento poderoso. Promover a mudança é papel de todos."
                        }
                    },
                    {
                        id: "C",
                        text: "Denunciar diretamente à supervisão",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "A supervisão aplica sanções, mas o clima de confiança na equipe se fragiliza.",
                            learning: "A denúncia pode ser necessária, mas educar e dialogar são caminhos sustentáveis. Busque equilíbrio."
                        }
                    }
                ]
            },
            {
                id: 4,
                title: "Desmatamento Ilegal",
                image: "assets/images/fase4.png",
                description: "João descobre um desmatamento não autorizado em uma área próxima ao terminal.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Ignorar, achando que não é com ele",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "O desmatamento avança, afetando a fauna e flora local.",
                            learning: "A proteção da biodiversidade é um compromisso coletivo. Omissão também é escolha."
                        }
                    },
                    {
                        id: "B",
                        text: "Denunciar às autoridades ambientais",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "A área é embargada e as ações ilegais são contidas.",
                            learning: "Excelente! Denunciar atividades ilegais é um ato de cidadania ambiental."
                        }
                    },
                    {
                        id: "C",
                        text: "Tentar conversar com os responsáveis",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "A tentativa falha e João é ameaçado.",
                            learning: "Em casos ilegais, preserve sua segurança e recorra aos canais corretos."
                        }
                    }
                ]
            },
            {
                id: 5,
                title: "Descarte de Resíduos Perigosos",
                image: "assets/images/fase5.png",
                description: "João nota que baterias e óleos estão sendo descartados sem controle.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Achar que é tarefa de outro setor",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "A contaminação persiste e compromete o solo.",
                            learning: "Cuidar do ambiente é responsabilidade compartilhada. Atue com corresponsabilidade."
                        }
                    },
                    {
                        id: "B",
                        text: "Sugerir ponto de coleta à supervisão",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "A proposta é aceita e o terminal melhora sua gestão ambiental.",
                            learning: "Ótima iniciativa! Mudanças começam com boas ideias."
                        }
                    },
                    {
                        id: "C",
                        text: "Descartar em outro lugar considerado \"mais seguro\"",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "O problema só muda de lugar. O impacto continua.",
                            learning: "Soluções improvisadas perpetuam riscos. Busque sempre os caminhos adequados."
                        }
                    }
                ]
            }
        ]
    },
    
    // Personagem Ana - Agente de Meio Ambiente
    ana: {
        name: "Ana - Agente de Meio Ambiente",
        avatar: "assets/images/ana.png",
        phases: [
            {
                id: 1,
                title: "Plantações Invadindo Área de Proteção",
                image: "assets/images/fase1.png",
                description: "Durante uma visita de campo, Ana percebe plantações avançando sobre a Área de Preservação Permanente (APP).",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Deixar pra lá, acreditando que será resolvido depois",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "A vegetação nativa é suprimida, gerando erosão e perda de biodiversidade.",
                            learning: "O tempo é decisivo em ações ambientais. Adiar é arriscar. Agir cedo evita danos maiores."
                        }
                    },
                    {
                        id: "B",
                        text: "Registrar e comunicar oficialmente ao setor responsável",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "A situação é contida a tempo e medidas de recuperação são adotadas.",
                            learning: "A atitude correta protege o ecossistema e mostra compromisso com a preservação."
                        }
                    },
                    {
                        id: "C",
                        text: "Conversar informalmente com o agricultor",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "Apesar da boa intenção, sem formalização, nada é feito.",
                            learning: "O diálogo é importante, mas problemas ambientais exigem registro e ação institucional."
                        }
                    }
                ]
            },
            {
                id: 2,
                title: "Animais Silvestres no Canteiro",
                image: "assets/images/fase2.png",
                description: "Ana avista um tamanduá próximo à área operacional.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Espantar o animal com barulho para evitar acidentes",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "O animal foge desorientado e pode se machucar.",
                            learning: "A fauna é parte do território. Intervenções inadequadas podem gerar mais riscos."
                        }
                    },
                    {
                        id: "B",
                        text: "Acionar a equipe de fauna para manejo correto",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "O animal é removido com segurança e devolvido ao habitat.",
                            learning: "Excelente escolha! Cuidar dos animais também é parte da responsabilidade ambiental."
                        }
                    },
                    {
                        id: "C",
                        text: "Ignorar, achando que ele vai embora sozinho",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "O animal pode invadir áreas de risco e se ferir.",
                            learning: "Mesmo que pareça inofensivo, a presença de fauna deve sempre ser monitorada."
                        }
                    }
                ]
            },
            {
                id: 3,
                title: "Poluição em Curso d'Água",
                image: "assets/images/fase3.png",
                description: "Ana identifica um curso d'água com coloração suspeita próximo a uma área industrial.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Coletar amostras e acionar a equipe de análise ambiental",
                        isCorrect: true,
                        number: 1,
                        result: {
                            impact: "A fonte de contaminação é identificada e medidas de contenção são implementadas rapidamente.",
                            learning: "Evidências são fundamentais para ações ambientais efetivas. Procedimentos técnicos garantem resultados."
                        }
                    },
                    {
                        id: "B",
                        text: "Fotografar e postar nas redes sociais para denunciar",
                        isCorrect: false,
                        number: 2,
                        result: {
                            impact: "A denúncia gera repercussão, mas sem análise técnica, a ação de contenção é atrasada.",
                            learning: "Redes sociais podem ser aliadas, mas o protocolo técnico deve ser priorizado em emergências ambientais."
                        }
                    },
                    {
                        id: "C",
                        text: "Aguardar para ver se a situação se normaliza naturalmente",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "A contaminação se espalha, afetando mais áreas e dificultando a recuperação.",
                            learning: "Em casos de poluição, cada minuto conta. A natureza precisa de intervenção rápida em casos de contaminação."
                        }
                    }
                ]
            },
            {
                id: 4,
                title: "Licenciamento Ambiental Irregular",
                image: "assets/images/fase4.png",
                description: "Ana descobre que uma empresa está operando com licença ambiental vencida há meses.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Notificar formalmente a empresa e estabelecer prazo para regularização",
                        isCorrect: true,
                        number: 1,
                        result: {
                            impact: "A empresa inicia o processo de regularização e implementa melhorias ambientais.",
                            learning: "O cumprimento da legislação ambiental é inegociável, mas o diálogo institucional pode trazer resultados positivos."
                        }
                    },
                    {
                        id: "B",
                        text: "Aplicar multa imediatamente sem aviso prévio",
                        isCorrect: false,
                        number: 2,
                        result: {
                            impact: "A empresa recorre judicialmente e o processo se arrasta por anos sem solução efetiva.",
                            learning: "Medidas punitivas são necessárias, mas o objetivo principal deve ser a regularização e proteção ambiental."
                        }
                    },
                    {
                        id: "C",
                        text: "Ignorar a situação por se tratar de uma empresa importante para a economia local",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "A operação irregular continua, gerando riscos ambientais crescentes.",
                            learning: "Desenvolvimento econômico e proteção ambiental devem caminhar juntos. Não há economia saudável em ambiente degradado."
                        }
                    }
                ]
            },
            {
                id: 5,
                title: "Espécies Invasoras",
                image: "assets/images/fase5.png",
                description: "Ana identifica espécies invasoras que estão se proliferando e ameaçando o ecossistema local.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Elaborar um plano de manejo com especialistas",
                        isCorrect: true,
                        number: 1,
                        result: {
                            impact: "O controle é feito de forma técnica e gradual, protegendo as espécies nativas.",
                            learning: "Intervenções em ecossistemas exigem conhecimento científico e planejamento cuidadoso."
                        }
                    },
                    {
                        id: "B",
                        text: "Remover imediatamente todas as espécies invasoras identificadas",
                        isCorrect: false,
                        number: 2,
                        result: {
                            impact: "A remoção abrupta causa desequilíbrio e abre espaço para novas invasões.",
                            learning: "Ações precipitadas em ecossistemas podem causar mais danos que benefícios. Equilíbrio é fundamental."
                        }
                    },
                    {
                        id: "C",
                        text: "Deixar que a natureza se encarregue do equilíbrio",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "As espécies invasoras dominam o ambiente e reduzem drasticamente a biodiversidade local.",
                            learning: "Quando o equilíbrio natural já foi alterado, a intervenção humana consciente é necessária para restauração."
                        }
                    }
                ]
            }
        ]
    },
    
    // Personagem Lucas - Jovem Aprendiz
    lucas: {
        name: "Lucas - Jovem Aprendiz",
        avatar: "assets/images/lucas.png",
        phases: [
            {
                id: 1,
                title: "Desperdício de Água",
                image: "assets/images/fase3.png",
                description: "Lucas observa uma torneira pingando constantemente em uma das áreas comuns.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Fechar a torneira com força para parar o vazamento",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "A torneira quebra e o vazamento aumenta.",
                            learning: "Boa intenção, mas sem conhecimento técnico, pode gerar mais problemas. Aja com cuidado."
                        }
                    },
                    {
                        id: "B",
                        text: "Informar à manutenção predial",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "O conserto é feito e o desperdício é interrompido.",
                            learning: "Ótima atitude! A água é um bem precioso e cada gota conta."
                        }
                    },
                    {
                        id: "C",
                        text: "Ignorar, pensando que é pouco",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "Litros de água são perdidos ao longo do dia.",
                            learning: "Pequenos gestos fazem grande diferença. Guardiões do clima cuidam dos detalhes."
                        }
                    }
                ]
            },
            {
                id: 2,
                title: "Lixo no Refeitório",
                image: "assets/images/fase4.png",
                description: "Lucas percebe colegas descartando restos de comida e embalagens fora do local correto.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Chamar atenção dos colegas na frente de todos",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "Os colegas se sentem constrangidos e reagem mal.",
                            learning: "Conscientizar é importante, mas o modo como se fala faz toda a diferença."
                        }
                    },
                    {
                        id: "B",
                        text: "Dar o exemplo e sugerir a separação correta dos resíduos",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "Outros observam e passam a imitar a boa prática.",
                            learning: "Liderar pelo exemplo é uma das formas mais eficazes de inspirar mudanças."
                        }
                    },
                    {
                        id: "C",
                        text: "Jogar o lixo dos colegas no lugar certo sem dizer nada",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "Resolve momentaneamente, mas não gera transformação.",
                            learning: "Atitudes individuais são valiosas, mas a educação coletiva é o que gera mudança duradoura."
                        }
                    }
                ]
            },
            {
                id: 3,
                title: "Projeto de Educação Ambiental",
                image: "assets/images/fase1.png",
                description: "Lucas tem a oportunidade de propor um projeto de educação ambiental para a empresa.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Propor um projeto complexo e ambicioso para impressionar os gestores",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "O projeto é considerado inviável e acaba sendo arquivado.",
                            learning: "Projetos sustentáveis precisam ser realistas e implementáveis. Comece com passos pequenos, mas concretos."
                        }
                    },
                    {
                        id: "B",
                        text: "Copiar um projeto pronto da internet sem adaptações",
                        isCorrect: false,
                        number: 2,
                        result: {
                            impact: "O projeto não atende às necessidades específicas da empresa e da comunidade local.",
                            learning: "Cada contexto é único. Soluções ambientais precisam ser personalizadas para serem efetivas."
                        }
                    },
                    {
                        id: "C",
                        text: "Desenvolver um projeto simples baseado em necessidades reais observadas",
                        isCorrect: true,
                        number: 3,
                        result: {
                            impact: "O projeto é aprovado e gera resultados positivos e mensuráveis.",
                            learning: "Observação e conexão com a realidade são fundamentais para projetos de impacto. Simplicidade e foco trazem resultados."
                        }
                    }
                ]
            },
            {
                id: 4,
                title: "Uso Excessivo de Descartáveis",
                image: "assets/images/fase5.png",
                description: "Lucas nota o uso excessivo de copos e utensílios descartáveis no escritório.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Criticar publicamente quem usa descartáveis",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "Cria-se um ambiente de tensão e resistência à mudança.",
                            learning: "Mudanças de hábito exigem abordagens positivas e não punitivas."
                        }
                    },
                    {
                        id: "B",
                        text: "Propor uma campanha para adoção de itens reutilizáveis",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "A empresa adota canecas e utensílios permanentes, reduzindo significativamente o lixo gerado.",
                            learning: "Propostas construtivas e bem fundamentadas têm poder de transformação organizacional."
                        }
                    },
                    {
                        id: "C",
                        text: "Substituir secretamente os descartáveis por opções biodegradáveis",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "A ação gera confusão e é revertida pela administração.",
                            learning: "Mudanças sustentáveis precisam ser transparentes e participativas para serem duradouras."
                        }
                    }
                ]
            },
            {
                id: 5,
                title: "Economia de Energia",
                image: "assets/images/fase2.png",
                description: "Lucas percebe que os equipamentos e luzes ficam ligados mesmo quando não estão em uso.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Desligar tudo ao final do expediente sem avisar ninguém",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "Alguns processos importantes são interrompidos, causando problemas operacionais.",
                            learning: "Economia de energia é importante, mas precisa ser feita com conhecimento dos processos e sistemas."
                        }
                    },
                    {
                        id: "B",
                        text: "Sugerir a instalação de sensores de presença e temporizadores",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "A empresa implementa a solução e reduz significativamente o consumo de energia.",
                            learning: "Tecnologia e automação podem ser grandes aliadas da sustentabilidade quando bem aplicadas."
                        }
                    },
                    {
                        id: "C",
                        text: "Colocar avisos de "desligue a luz" por toda parte",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "Os avisos são ignorados após algumas semanas e o desperdício continua.",
                            learning: "Avisos e lembretes têm efeito limitado. Mudanças sistêmicas e estruturais são mais efetivas."
                        }
                    }
                ]
            }
        ]
    },
    
    // Personagem Clara - Liderança Comunitária
    clara: {
        name: "Clara - Liderança Comunitária",
        avatar: "assets/images/clara.png",
        phases: [
            {
                id: 1,
                title: "Lixo às Margens do Igarapé",
                image: "assets/images/fase5.png",
                description: "Clara encontra lixo acumulado nas margens do igarapé onde a comunidade costuma pescar.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Organizar um mutirão com os vizinhos para limpar o local",
                        isCorrect: true,
                        number: 1,
                        result: {
                            impact: "A ação mobiliza a comunidade e fortalece o cuidado com o território.",
                            learning: "Liderança se mostra no exemplo. A mobilização comunitária transforma paisagens e relações."
                        }
                    },
                    {
                        id: "B",
                        text: "Denunciar à prefeitura nas redes sociais",
                        isCorrect: false,
                        number: 2,
                        result: {
                            impact: "A denúncia viraliza, mas gera embates e desconfiança entre comunidade e poder público.",
                            learning: "A denúncia pode ser necessária, mas diálogo e articulação fortalecem os vínculos."
                        }
                    },
                    {
                        id: "C",
                        text: "Recolher o lixo sozinha",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "Clara se sobrecarrega e o problema volta dias depois.",
                            learning: "O esforço individual é nobre, mas o cuidado com o território deve ser coletivo."
                        }
                    }
                ]
            },
            {
                id: 2,
                title: "Uso Indevido da Nascente",
                image: "assets/images/fase1.png",
                description: "Moradores estão captando água diretamente de uma nascente sem controle, com risco de contaminação.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Conversar com a associação comunitária para criar regras de uso",
                        isCorrect: true,
                        number: 1,
                        result: {
                            impact: "A comunidade constrói soluções e protege a nascente.",
                            learning: "Diálogo, participação e corresponsabilidade são pilares da educação ambiental comunitária."
                        }
                    },
                    {
                        id: "B",
                        text: "Ignorar, achando que não há alternativas",
                        isCorrect: false,
                        number: 2,
                        result: {
                            impact: "A nascente seca com o tempo e o abastecimento da comunidade é comprometido.",
                            learning: "Proteger as águas é proteger a vida. Não agir também gera consequências."
                        }
                    },
                    {
                        id: "C",
                        text: "Criticar os vizinhos nas redes sociais",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "A ação gera conflitos e desmobiliza a comunidade.",
                            learning: "Cuidar do território exige sensibilidade e articulação. Redes sociais são ferramentas, mas precisam de propósito e cuidado."
                        }
                    }
                ]
            },
            {
                id: 3,
                title: "Horta Comunitária",
                image: "assets/images/fase4.png",
                description: "Clara identifica um terreno baldio que poderia ser transformado em uma horta comunitária.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Ocupar o terreno e começar a plantar sem autorização",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "O projeto é interrompido por questões legais e gera conflito com o proprietário.",
                            learning: "Projetos comunitários precisam respeitar aspectos legais para serem sustentáveis a longo prazo."
                        }
                    },
                    {
                        id: "B",
                        text: "Articular com a prefeitura e proprietário para cessão do espaço",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "A horta é implementada com apoio institucional e se torna um projeto modelo.",
                            learning: "Articulação institucional e diálogo são fundamentais para projetos comunitários duradouros."
                        }
                    },
                    {
                        id: "C",
                        text: "Desistir da ideia por parecer muito trabalhosa",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "O terreno continua abandonado e a comunidade perde uma oportunidade de melhoria.",
                            learning: "Transformações exigem persistência. O trabalho coletivo distribui o esforço e multiplica resultados."
                        }
                    }
                ]
            },
            {
                id: 4,
                title: "Queimadas na Região",
                image: "assets/images/fase2.png",
                description: "Clara percebe que alguns moradores estão fazendo queimadas para limpar terrenos.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Promover uma campanha educativa sobre os riscos das queimadas",
                        isCorrect: true,
                        number: 1,
                        result: {
                            impact: "A comunidade adota práticas alternativas e as queimadas diminuem significativamente.",
                            learning: "Educação ambiental contextualizada é poderosa para transformar práticas culturais nocivas."
                        }
                    },
                    {
                        id: "B",
                        text: "Chamar a polícia ambiental para multar os responsáveis",
                        isCorrect: false,
                        number: 2,
                        result: {
                            impact: "Gera-se um clima de hostilidade na comunidade e as práticas continuam às escondidas.",
                            learning: "Abordagens punitivas sem educação prévia podem gerar resistência em vez de mudança."
                        }
                    },
                    {
                        id: "C",
                        text: "Aceitar a prática como parte da cultura local",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "As queimadas aumentam, causando problemas respiratórios e riscos de incêndios maiores.",
                            learning: "Tradições culturais podem e devem evoluir quando representam riscos ambientais e à saúde."
                        }
                    }
                ]
            },
            {
                id: 5,
                title: "Projeto de Reciclagem",
                image: "assets/images/fase3.png",
                description: "Clara quer implementar um projeto de coleta seletiva na comunidade, mas enfrenta resistência.",
                question: "O que você faria?",
                options: [
                    {
                        id: "A",
                        text: "Desistir do projeto por falta de apoio",
                        isCorrect: false,
                        number: 1,
                        result: {
                            impact: "A oportunidade de melhoria ambiental é perdida e o lixo continua sendo descartado incorretamente.",
                            learning: "Resistências fazem parte de processos de mudança. Persistência é fundamental para lideranças comunitárias."
                        }
                    },
                    {
                        id: "B",
                        text: "Começar com um projeto piloto em uma área menor",
                        isCorrect: true,
                        number: 2,
                        result: {
                            impact: "O sucesso do piloto convence mais pessoas e o projeto se expande naturalmente.",
                            learning: "Demonstrações práticas são mais convincentes que argumentos. Comece pequeno, mas comece."
                        }
                    },
                    {
                        id: "C",
                        text: "Impor o projeto usando sua autoridade como líder",
                        isCorrect: false,
                        number: 3,
                        result: {
                            impact: "O projeto é sabotado e Clara perde credibilidade como liderança.",
                            learning: "Liderança comunitária se baseia em confiança e construção coletiva, não em imposição."
                        }
                    }
                ]
            }
        ]
    }
};

// Mensagens finais baseadas na pontuação
const finalMessages = {
    0: "Você não acertou nenhuma questão. Que tal tentar novamente e aplicar os conhecimentos sobre preservação ambiental?",
    1: "Você acertou apenas uma questão. Continue aprendendo sobre como suas ações impactam o meio ambiente!",
    2: "Você acertou duas questões. Está no caminho certo para se tornar um verdadeiro Guardião do Clima!",
    3: "Você acertou três questões. Muito bom! Você demonstra consciência ambiental!",
    4: "Você acertou quatro questões. Excelente! Você tem grande potencial como Guardião do Clima!",
    5: "Parabéns! Você acertou todas as questões! Você é um verdadeiro Guardião do Clima!"
};

