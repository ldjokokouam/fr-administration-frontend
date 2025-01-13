# Projet WEB
Projet de numérisation de gestion des associations par les services publics.

## **Description**
Ce projet utilise le framework **NestJS** pour implémenter une API backend capable de :
- Gérer des utilisateurs (CRUD).
- Gérer des associations (CRUD).
- Gérer des roles
- Gérer l'authentification ainsi que la sécurité

Il existe deux roles, admin et membre. Un admin peut ajouter, modifier et supprimer des user/associations/roles.

Quant au frontend de notre application web, il est réalisé sous **Angular** et permet de : s'authentifier / créer, mettre à jour, supprimer et lister des utilisateurs et des associations.

## **Structure du projet**
- **Users Module** : Gère les opérations CRUD sur les utilisateurs.
- **Associations Module** : Gère les opérations CRUD sur les associations et récupère leurs membres.
- **Auth Module** : Gère l'authentification, le hashage et la validation des utilisateurs.

## **Installations nécessaires**

Commencer par installer [NodeJS], une plateforme qui permet d'exécuter du JavaScript côté serveur. On l'installe directement depuis le site. (https://nodejs.org/en/download/prebuilt-installer)

On installe également [PostMan] aussi depuis le site.  (https://www.postman.com/) 
C'est un outil pour tester les API backend, en envoyant des requêtes HTTP et en visualisant les réponses.

Pour le front, il est impératif d'installer **Angular** avec la commande suivante : 
``` bash
npm install -g @angular/cli
```


## **Étapes du projet**

### Backend
1. Premiers pas avec NestJS 
2. Contrôleurs et première API
3. Modules et logique métier
4. TypeORM, Repository et données
5. OpenAPI
6. Tester son backend NestJS
7. Sécurité
8. Développement

### Frontend
1. Exercice 1 : Liste d'objets avec Angular-Materials
2. Exercice 2 : page de login, et première communication avec le backend
3. Exercice 3 : barre de navigation et déconnexion
4. Exercice 4 : Réalisation du projet


# Backend
## **1. Premiers pas avec NestJS**

### **Pourquoi NodeJS ?**
NestJS est un framework pour Node.js qui utilise TypeScript, idéal pour construire des applications backend rapides, organisées et faciles à maintenir grâce à sa structure modulaire et ses bonnes pratiques intégrées.

### **Installation de NestJS**

Installer la CLI de NestJS : 

``` bash
npm i -g @nestjs/cli
```

### **Création d'un projet avec un squelette NestJS**
Un squelette est une structure de projet préconfigurée, contenant tous les fichiers de base nécessaires pour démarrer rapidement. Ce squelette inclut des fichiers pour le démarrage, des exemples de modules, des contrôleurs et des services.


Nous avons crée un nouveau projet en exécutant :

``` bash
nest new fr-administration
```

### **Lancement du serveur**

Le node module est propore à chacun, il ne peut pas être mis sur Git, donc ne pas oublier de faire 
``` bash
npm install
```
avant de run le backend : 
``` bash
npm run start
```

Le serveur sera accessible par défaut à l'adresse  : 


On peut tester avec une requête HTTP GET :
![Sur PostMan](/fr-administration-front/assets/TestLancementServeur.png)

Tout fonctionne bien, on a un code 200 et une réponse : Hello World ! 


### **Modules**
Les modules dans NestJS servent à organiser le code en regroupant les fonctionnalités liées à une même responsabilité métier.

La commande pour créer un module est : 
``` bash
nest g module <nom-du-module>
```

Nous avons crée un module user : 
``` bash
nest g module users
```

## **2. Contrôleurs et première API**

### **Premier contrôleur**
Un contrôleur dans NestJS gère les requêtes HTTP et lie les routes aux méthodes de traitement définies dans le backend.

Nous avons crée un premier contrôleur pour notre module users, prcédemment crée dans la première partie, à l'aide de la commande suivante : 
``` bash
nest g controller users
```

### **Premier endpoint**
Un endpoint est une URL qui permet à un client d'accéder aux ressources du serveur, définie à l'aide de décorateurs comme @Get(), @Post(), ..

Dans users.controller.ts, on a ajouté un premier endpoint pour récupérer une liste d'utilisateurs statiques.

Nous obtenons le résultat suivant, en testant sur PostMan : ![PostMan](assets/TestPremierEndpoint.png)


### **User Model**
Dans le module users, nous avons créé un modèle représentant un utilisateur dans le fichier user.entity.ts, que nous avons crée manuellement. 
Ce modèle inclut les propriétés suivantes : 

- id: un identifiant unique pour chaque utilisateur.
- lastname: le nom de famille de l'utilisateur.
- firstname: le prénom de l'utilisateur.

Nous avons modifié la classe UsersController pour récupérer toutes les données depuis un tableau simulant la base de données. Ce tableau a été initialisé avec un utilisateur par défaut :

``` bash
const users: User[] = [
  {
    id: 0,
    lastname: 'Doe',
    firstname: 'John',
  },
];
```

Nous avons relancé le backend et nous avons testé les endpoints avec Postman pour vérifier que l'on pouvait bien récupérer toutes les données utilisateurs.

![](/fr-administration-front/assets/TestUserModel.png)


### **CRUD**
Pour cette étape, nous avons implémenté toutes les méthodes nécessaires pour gérer les utilisateurs via un CRUD (Create, Retrieve, Update, Delete) dans UsersController. Voici les étapes principales que nous avons suivies :

* **Création (Create)**

Nous avons ajouté un endpoint **POST** pour permettre la création d'un nouvel utilisateur.
L'utilisateur est ajouté à notre tableau users grâce à users.push(newUser).

Les données du nouvel utilisateur sont envoyées via le body de la requête et récupérées avec @Body().
Actuellement, on ne peut pas faire en sorte que le backend gère les IDs automatiquement, on y arrivera un peu plus tard, au niveau du back du backend. Pour l'instant c'est à nous de le créer. En créant à chaque fois un ID égal à la taille du tableau, qui augmente à chaque push. 

- Remarque : 
Au niveau du @Body, au lieu de faire : 
``` bash
@Post()
    create(@Body() input: {id: number, lastname: string, firstname: string}): User {
       ...
    }
```

Il est plus recommandé de faire : 
``` bash
@Post()
    create(@Body() input: any : User {
       ...
    }
```
Pour avoir moins de restrictions. 


Nous avons testé cette fonctionnalité :
![](/fr-administration-front/assets/TestPOST.png)


* **Récupération (Retrieve)**
1. Récupérer tous les utilisateurs

Endpoint : **GET /users/all** (Endpoint STATIQUE)

--> Renvoie tous les utilisateurs sous forme de tableau : 
![](/fr-administration-front/assets/TestGETALL.png)


2. Récupérer un utilisateur par ID

Endpoint : **GET /users/:id**  (Endpoint DYNAMIQUE)
! Il faut accéder  l'id via parametre.id !

--> Renvoie l'utilisateur ayant l'ID fourni : 
![](/fr-administration-front/assets/TestGETID.png)


* **Mise à jour (Update)**
Endpoint : **PUT /users/:id** pour mettre à jour les informations d'un utilisateur.

Les nouvelles données sont récupérées via @Body() et l'ID via @Param().

Seuls les champs renseignés dans le body sont mis à jour. 

![](/fr-administration-front/assets/TestPUT.png)



* **Mise à jour (Update)** 
Endpoint :  **DELETE /users/:id** pour supprimer un utilisateur via son ID.
Pour supprimer un utilisateur, nous avons utilisé la méthode splice() sur notre tableau users.

![](/fr-administration-front/assets/TestDELETE.png)



- Si l'utilisateur demandé n'existe pas (par exemple, pour un ID inexistant), le serveur renvoie une erreur 404 grâce à HttpException.
``` bash 
throw new HttpException(`User with ID ${parameter.id} not found`, HttpStatus.NOT_FOUND);
``` 

![](/fr-administration-front/assets/Test404.png)


## **Modules et logique métier**
1 module ==> 1 et 1 seule responsabilité métier, et les modules travaillent ensemble. 

### **Bonnes pratiques**
La logique métier doit être implémentée dans la **couche services**, appelée uniquement par les contrôleurs pour interagir avec les clients, et les services collaborent directement entre eux pour gérer les dépendances intermodules.

### **1. Génération d'un service utilisateur**
Pour générer un service, on utilise la commande suivante :
```bash
nest g service <nomService>
```
Ce service sera injectable dans le contrôleur grâce au décorateur @Injectable().

Par exemple, dans notre cas, on veut créer le service users : 
```bash
nest g service users
```

### **2. Déplacement de la base de données vers le service
Nous avons déplacé le tableau **users** depuis le **users.controller.ts** vers le **users.service.ts**, et nous avons ajouté un nouvel attribut age à chaque utilisateur :
```bash
{
    id: 0,
    lastname: 'Doe',
    firstname: 'John',
    age: 31
}
```

### **3. Déplacement de la logique métier vers le service**
Dans user.controller.ts , on avait les body des méthodes CRUD, on les a commentés et on a fait des appels sur ces méthodes à partir de users.service.ts  
(Nous avons délocalisé nos méthodes CRUD).

C'est le service qui se charge de TOUT désormais ! 

Par exemple, pour le create dans le controller : 
```bash
@Post()
create(@Body() input: any): User {
    return this.service.create(input.lastname, input.firstname, input.age);
}
```
Implémentation dans le service : 
```bash
create(lastname: string, firstname: string, age: number): User {
    const user = { id: this.users.length, lastname, firstname, age };
    this.users.push(user);
    return user;
}
```

On a refait les tests , qu'on a fait précédemment pour les opérations CRUD, et tout marche ! 


### **4. Génération du module Associations**

Nous avons crée un **module**, un **contrôleur** et un **service** pour les associations :

```bash
nest g module associations
nest g controller associations
nest g service associations
```

Nous avons également crée un fichier **association.entity.ts**, dans lequel nous avons les propriétés suivantes : 
- id : un identifiant unique pour chaque association.
- idUsers : liste des ids des users qui sont dans l'association
- name : le nom de l'association


Dans le associations.service.ts, nous avons déclaré un tableau statique des associations et implémenté les fonctionnalités CRUD :
```bash
const associations: Association[] = [
    { id: 0, 
    name: 'Club A', 
    idUsers: [0, 1] },
];
```

### **5. Faire interagir les services**
Nous avons exporté le **UsersService** dans le module **users.module.ts**, importé **UsersModule** dans le module associations et injecté **UsersService** dans **AssociationsService**.

## **OpenAPI**
Nous allons maintenant intégrer Swagger (OpenAPI) à notre projet NestJS. 

### **1. Installation**
Nous avons exécuté la commande suivante pour installer les dépendances nécessaires :
```bash
npm install --save @nestjs/swagger swagger-ui-express
```

Nous avons aussi ajouté quelques lignes au fichier **main.ts**, comme demandé dans le TP. 

En relançant notre backend, et en nous connectant à **http://localhost:3000/api/** , nous obtenons l'interface OpenAPI suivante : 
![](/fr-administration-front/assets/Installation%20OpenAPI.jpeg)

### **2. Configuration**

#### **a) Regroupement d'APIs par tags**
Pour changer le tag "par défaut" des APIs, nous avons le décorateur **@ApiTags('<tag>')** aux controlleurs users et associations. 

Dans notre controlleur association par exemple : 
```bash
import { ApiTags } from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
export class UsersController {
    ...
```
Nous obtenons ce qui suit : 
![](/fr-administration-front/assets/Configuration%20Swagger.jpeg)


#### **b) Input**
Pour améliorer la documentation des données envoyées via POST/PUT, nous avons crée une classe dédiée avec des propriétés documentées :

```bash
import { ApiProperty } from '@nestjs/swagger';

export class UserInput {
  @ApiProperty({
    description: 'Le prénom de l’utilisateur',
    example: 'John',
  })
  public firstname: string;

  @ApiProperty({
    description: 'Le nom de famille de l’utilisateur',
    example: 'Doe',
  })
  public lastname: string;

  @ApiProperty({
    description: 'L’âge de l’utilisateur',
    example: 30,
    minimum: 18,
  })
  public age: number;
}

Nous avons utilisé cette classe dans nos méthodes de contrôleur users :
```bash
@Post()
@ApiCreatedResponse({
  description: 'L’utilisateur a été créé avec succès.',
})
public async create(@Body() input: UserInput): Promise<User> {
  return this.service.create(input.firstname, input.lastname, input.age);
}
```

Nous obtenons le résultat suivant : 
- GET all Users :
![](/fr-administration-front/assets/GET%20all%20User.jpeg)
- GET User by id :
![](/fr-administration-front/assets/GET%20User%20by%20id.jpeg)
- PUT : 
![](/fr-administration-front/assets/PUT%20user.jpeg)
- DELETE : 
![](/fr-administration-front/assets/DELETE%20user.jpeg)
- POST : 
![](/fr-administration-front/assets/Post%20User.jpeg)


On fait après la même chose pour Association : 
- GET all Associations :
![](/fr-administration-front/assets/GET%20all%20Associations.jpeg)
- GET User by id :
![](/fr-administration-front/assets/GET%20association%20by%20id.jpeg)
- PUT : 
![](/fr-administration-front/assets/PUT%20Association.jpeg)
- DELETE : 
![](/fr-administration-front/assets/DELETE%20association.jpeg)
- POST : 
![](/fr-administration-front/assets/POST%20Association.jpeg)

## **Tester son backend NestJS**

Dans cette partie nous allons écrire des tests unitaires pour s'assurer que les composants de notre backend NestJS fonctionnent comme prévu. 



### **1. Démarrage**

Nous commençons par installer les outils nécessaires : le framework de test jest (utilisé par défaut dans NestJS)
```bash
npm i --save-dev @nestjs/testing
```

### **2. Premier test du contrôleur des users**

On commence par vérifier que le fichier **users.controller.spec.ts** existe bel-et-bien. 
Il est généré automatiquement avec la création du module Users.



## **Sécurité**
### **Authentification**
Dans cette partie, nous avons implémenté l'authentification, c'est-à-dire que nous avons restreint l'accès aux APIs uniquement aux utilisateurs authentifiés. 

Pour cela, nous avons installé les modules requis : la bibliothèque **passport**, pour gérer l'authentification, et sa stratégie **passport-local** (basée sur identifiant/mot de passe) :
```bash
npm install --save @nestjs/passport passport passport-local
npm install --save-dev @types/passport-local
npm audit fix
```

Après, nous avons rajouté l'attribut **public password: string;** dans le fichier **user.entity.ts** et nous avons mis à jour son constructeur. 

Dans le fichier **users.service.ts**, nous avons : 
- mis à jour le tableau **users** en ajoutant des mots de passe par défaut pour John, Léa et Nourchene. 
- modifié la méthode **create** pour qu'elle prenne un paramètre password (pour créer des utilisateurs avec un mot de passe)
- modifié la méthode **updateUser**  en ajoutant un paramètre optionnel password pour permettre la mise à jour du mot de passe.

Pour l'instant, nous gérons des mot de passe en clair, il n'y a **pas encore de hachage** effectué (nous le réaliserons plus tard dans cette partie). 

Nous avons touché également au fichier **users.controller.ts** pour l'adapter à la gestion des mots de passe : 
- Lors de la création d'un utilisateur (**create**), on doit maintenant accepter un mot de passe dans le corps de la requête (@Body).
- Lors de la mise à jour d'un utilisateur (**updateUser**), on dois permettre de mettre à jour le mot de passe.

Nous avons également adapté le fichier **user-input.ts** : nous avons rajouté une propriété Password.

### **Module Auth**
Nous avons commencé par générer le module auth : 
```bash
nest generate module auth
```

ainsi qu'un service auth : 
```bash
nest generate service auth
```

--> On remarque que nous avons un dossier **auth** qui s'est rajouté à notre projet, contenant les fichiers **auth.module.ts**, **auth.service.spec.ts** et **auth.service.ts**

Dans le fichier **auth.service.ts**, nous implémentons une méthode **validateUser** qui prend comme paramètres l'id et le password. Elle recherche tout d'abord l'utilisateur par ID, si l'utilisateur n'existe pas, elle lève une exception, sinon elle vérifie le mot de passe : si le mot de passe est correcte, elle renvoie l'utilisateur, sinon, elle retourne undefined.

Pour que le **service Auth** puisse utiliser le **UsersService**, nous l'avons importer dans le **module Auth**.


### **Local Strategy**
Nous avons commencé par créer dans le répertoire src/auth, un fichier nommé **local.strategy.ts** dans lequel nous avons collé le code donné.

Ensuite, nous avons modifié le fichier **auth.module.ts** pour importer et configurer la stratégie locale.

### **Garde**
Pour mettre en place un guard qui permettrait de protéger certains endpoints avec l'authentification, nous avons commencé par générer un contrôleur dans le module auth : 
```bash
nest generate controller auth
```

Nous avons inclu dans notre fichier **auth.controller.ts**, la méthode **login()** donnée, et qui est décorée par **@UseGuards(AuthGuard('local'))** qui la protège. 
Ce qu'il faut savoir sur cette méthode c'est qu'elle délègue toute la logique d'authentification à sa garde. 

Quelques explications : 
- Le AuthGuard utilise la stratégie local définie dans **local.strategy.ts** : 

Si le couple username et password est correct, l'utilisateur est authentifié et ses informations sont retournées.

Sinon, une exception UnauthorizedException est levée.

- La stratégie locale appelle la méthode **validate()** de **local.strategy.ts** pour valider les informations fournies.

- La méthode **validateUser()** dans **auth.service.ts** est appelée pour vérifier les informations de connexion.

Avant de tester notre API, il nous est demandé de "faire le nécessaire d'un point de vue base de données", ce qui revient à vérifier que le service **AuthService** contient bel-et-bien la méthode **validateUser** et que le tableau d'utilisateurs **users** contient bien des utilisateurs avec des mots de passe valides.

- Remarque : A chaque fois qu'on utilise un service, on doit l'injecter au niveau du constructeur.

Par exmeple: au niveau du **auth.service**, on injecte dans le constructeur : **private usersService: UsersService**, pour qu'il reconnaisse **users.service**




Nous obtenons le résultat suivant : 
- expected 201 with info of user with ID = 1

![](/fr-administration-front/assets/testAuth1.png)

- expecting 401 Unauthorized

![](/fr-administration-front/assets/testAuth2.png)

### **JWT**
Notre serveur est un serveur REST, et donc stateless. Nous utilisons donc un **Json Web Token (JWT)** pour be pas fournir les informations d'authentification à chaque fois. 

Nous avons commencé par installer le module **passport-jwt** : 
```bash
npm install --save @nestjs/jwt passport-jwt
```

Nous avons ajouté la méthode **login** donnée dans l'énoncé dans le **AuthService** et nous avons configuré l'injection de **JwtService**.

Nous avons crée un fichier **constants.ts** dans le dossier **auth/** pour stocker la clé secrète. Cette clé ne doit pas être stockée dans le code source. 

Nous avons également ajouté et configuré le **JwtModule** dans le module d'authentification **auth.module.ts**.

Lorsqu'on re-teste avec la commande précédente, on reçoit bien le token : 

![](/fr-administration-front/assets/testAuth3.png)


### **JWT Strategy**

Nous allons maintenant implémenter la stratégie JWT. 

Nous avons crée le fichier **jwt.strategy.ts** et nous l'avons rajouté et configuré au niveau du fichier **auth.module**. 

### **Protéger des APIs avec le token**
Nous avons modifié le contrôleur **users.Controller** pour inclure la garde **AuthGuard('jwt')**. Deux options se présentent à nous :

- Option 1 : Protéger toutes les routes du contrôleur, en ajoutant **@UseGuards(AuthGuard('jwt'))** au niveau du contrôleur.
- Option 2 : Protéger uniquement certaines routes, en ajoutant **@UseGuards(AuthGuard('jwt'))** uniquement sur les méthodes que nous voulions protéger.

Nous nous sommes penchées sur la deuxième option, souhaitant protéger que les routes que nous jugeons "sensibles" comme le **delete** et le **put** pour nos users par exemple.

Pour tester, n'importe quelle méthode, la **get all users** par exemple, il faut se connecter (**login**) avant, de récupérer le token renvoyé que l'on vient inclure dans notre requête **get all users** : 

![](/fr-administration-front/assets/testAuth4.png)

Si on ne fait pas login avant, on a pas le droit d'exécuter aucune requête : 

![](/fr-administration-front/assets/testAuth.png)

### **Fonction de hashage**
Nous allons intégrer maintenant le hachage de mot de passe à notre projet.

Nous commençons par installer les modules **bcrypt** (pour générer des hash sécurisés) et ses types :
```bash
npm i bcrypt
npm i -D @types/bcrypt
```

Dans **users.service.ts**, nous allons importer **bcrypt** et modifier la méthode **create**  de façon à transformer le mot de passe en un hash sécurisé, avant de l'envoyer au constructeur et de créer un utilisateur.


Dans **auth.service.ts**, nous allons maintenant importer **bcrypt** et  modifier la logique de connexion pour vérifier le mot de passe : nous allons comparer le mot de passe fourni par l'utilisateur avec le hash stocké grâce à la fonction **bcrypt.compare(password, hash)**, et on va renvoyer soit l’utilisateur soit "undefined". 

Désormais, lorsqu'on crée un utilisateur, et qu'on lui attribue un message (en clair), il est enregistré avec un mot de passe hashé : 
![](/fr-administration-front/assets/Hashage.png)



### **Helmet**
Nous allons commencer par installer le package **Helmet** en utilisant la commande suivante dans le terminal :
```bash
npm install --save helmet
```

Ainsi, lorsqu'on fait **curl -X http://localhost:3000 -v**, on obtient pleins d'informations sur notre backend : 
![](/fr-administration-front/assets/helmet.png)

Helmet supprime le header **X-Powered-By** , rendant notre application moins exposée et la protégeant des attaques comme e clickjacking, l'exécution de scripts malveillants (XSS), et bien plus encore.

## **8. Développement**
Dans cette partie , nous avons fait le développement de **Rôles** pour l'instant. Nous y reviendrons plus tard, après avoir fini tout le frontend. 

## Perspectives et réalisation 
- Nous pensions avoir fini le backend, mais nous venons de réaliser que nous avons ommis la partie **TypeORM, Repository et données**.
Nous avions donc dû créer une base de données **mydatadatabase.db** dans laquelle nous avons stocké les entités users, associations et rôles.
Par conséquent nous avons dû modifier les services et les controllers ainsi que les points specs de ces trois entités, et refaire des tests avec Postman. 

- Nous nous sommes assuré aussi de hasher le nouveau mot de passe entré par l'utilisateur, lors d'une modification de ses données, en faisant en sorte de garder la même clé salt et la même logique.

# Frontend

### **Création du nouveau projet**
Nous commençons par créer un projt front , avec SCSS comme type de feuille de style :
```bash
ng new --no-standalone fr-administration-front

n
SCSS
```

Pour lancer le front, on exécute la commande suivante : 
```bash
ng serve --open
```

Cette commande nous lance la page suivante sur l'url : **http://localhost:4200** (Par défaut)
![](/fr-administration/assets/angular.png)

## **Exercice 1 : Liste d'objets avec Angular-Materials**
Nous allons utiliser la bibliothèque **Materials** pour créer une page dédiée à une liste d'utilisateurs.


### **Création d'un composant Angular**
Dans le terminal, nous exécutons la commande suivante :
```bash
ng g component users-list
```
- Remarque : 

![](/fr-administration-front/assets/remarque.png)
Il faut bien mettre non ici au niveau de cette étape de création du projet, pour ne pas avoir de fichiers qui nous sont inutiles et qui pourraient nous créer des conflits . 



Cette commande nous crée un dossier **users-list** contenant les fichiers suivants :
- **users-list.component.html**      (Structure du composant)
- **users-list.component.scss**      (Style du composant)
- **users-list.component.spec.ts**   (Comportement du composant)
- **users-list.component.ts**






Angular nous met également à jour notre **app.module.ts** en y ajoutant l'import du composant.

### **Routing**
Comme nous utilisons la version standalone, nous allons modifier **app-routing.module.ts**, on y ajoute une nouvelle route pour associer une URL à notre nouveau composant Angular.

Nous remarquons, en lançant notre frontend, que le composant qu'on vient de créer **marche bien** (ce qui veut dire qu'il est bien relié ! ) : 

![](/fr-administration-front/assets/users-list%20works%20!.png)


### **Première édition**
On vide notre fichier **src/app/app.component.html**, on ne laisse que : 
```bash
<router-outlet></router-outlet>
```
En lançant l'application, nous avons désormais "users-list works!" sur une page blanche : 
![](/fr-administration-front/assets/page%20blanche.png)

### **Ajout de Angular Materials**
Il faudra installer Angular Material avec la commande suivante : 
```bash
ng add @angular/material

y

Rose/Red
y
Include and enable animations
```
Nous avons par exemple dans notre cas choisi le thème Rose/Red et nous avons dit oui à l'activation des styles typographiques et les animations Angular.

### **Ajout d'un module Material**

Dans le fichier **users-list.component.ts**, nous avons importé **MatTableModule** dans la section **imports**. 

### **Création de la classe User et d'un tableau contenant des enregistrements**
Nous avons rajouté le code donné dans le fichier **src/app/users-list/users-list.component.ts**.

### **Ajout du tableau**
Nous modifions le contenu du fichier **users-list.component.html** pour y ajouter une table Angular Material qui affichera les utilisateurs de notre tableau dataSource.

Dans **users-list.component.ts**, nous mettons à jour la classe **UsersListComponent** pour inclure les colonnes et les données. 

Dans **users-list.component.scss**, on ajoute le style pour centrer et redimensionner la table.

Lorsqu'on lance notre frontend, nous obtenons ceci : 
![](/fr-administration-front/assets/Exercice1.png)


## **Exercice 2 : page de login, et première communication avec le backend**

### **Création d'un nouveau composant pour le login**
```bash
ng g component login 
```

### **Mise à jour des routes**
Dans le fichier **app-routing.module.ts**, nous avons configuré les routes pour rediriger par défaut vers le **LoginComponent**.

### **Création de la page de login**
#### **Création des deux champs du login**
Nous avons ajouté les champs **username** et **password** avec un bouton dans **src/app/login/login.component.html**.

#### **Logique derrière le click**
Dans le fichier **login.component.html**, nous avons ajouté la directive **(click)** sur le bouton. 
Cette directive va appeler la fonction **login()** du fichier **login.component.ts** quand l'utilisateur clique dessus.

Voici ce que contient la fonction **login()** :

```typescript
  login(): void {
    const username: string = (document.getElementById('username') as HTMLInputElement).value;
    const password: string = (document.getElementById('password') as HTMLInputElement).value;
    console.log(username, password);
  }
```

#### **Récupération des données des champs**

Afin de lire les données saisies par l'utilisateur, on a ajouté les lignes suivantes au fichier `login.component.ts` :

```bash
+   const username: string = (document.getElementById('username') as HTMLInputElement).value;
+   const password: string = (document.getElementById('password') as HTMLInputElement).value;
+   console.log(username, password);
```

#### **Mise en place de la communication avec le backend**

Pour mettre en place la communication avec le backend, nous avons lancé la commande suivante dans le terminal :

```bash
node dist/main.js
```

Puis nous avons ajouté 

```bash
+ import { HttpClientModule } from '@angular/common/http';
...
imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatTableModule,
    MatSortModule,
+   HttpClientModule,
],

```

dans les imports du fichier `app.module.ts` pour que le front ait la capacité d'envoyer des requêtes.

#### **Modification de la liste des utilisateurs**

Tout d'abord, nous avons injecté le service `HttpClient` dans le composant de la liste de users `users-list.component.ts`.

Ensuite, nous avons modifié la fonction `ngOnInit` du fichier `users-list.component.ts`.

Enfin, nous avons réalisé une souscription à l'observable `request` et nous avons supprimé lme tableau de users du front car on le récupère depuis le backend à présent :

`UsersListComponent`

```typescript
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, lastValueFrom  } from 'rxjs';

- export class User {
-   constructor(
-     public id: number,
-     public password: string,
-     public lastname: string,
-     public firstname: string,
-     public age: number
-   ) {}
- }

- const users: User[] = [
-   new User(0, 'mdp1', 'Doe', 'John', 23),
-   new User(1, 'mdp2', 'Doe', 'Jane', 32)
- ]

@Component({
  selector: 'app-users-list',
  standalone: false,
  
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss'
})


export class UsersListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'lastname', 'firstname', 'age'];
  - dataSource = users;
  dataSource: any[] = []; // Tableau des utilisateurs récupérés

  constructor(
    private http: HttpClient
) {}

  ngOnInit() {
    console.log("UsersListComponent initialized!");
    this.loadUsers();  
  }

  loadUsers(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/users/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }
}
```

#### **Possibilité de problème de requête CORS**

Pour régler le message d'erreur dans notre console web, nous avons activé CORS et ajouté l'origine [http://localhost:4200](http://localhost:4200) de notre frontend :

```bash
  const app = await NestFactory.create(AppModule);
+ app.enableCors(
+    { 'origin':'http://localhost:4200' }
+  );
```

#### **Requête auprès du backend pour le login**

À présent, nous souhaitons réaliser des requêtes pour s'identifier. Pour cela, on va générer un fichier `src/app/api-helper.service.ts`. À l'intérieur, nous avons initialisé la variable `base_url`, située dans les fichiers `environment` et nous avons implémenté la méthode `post()` :

```typescript
export class ApiHelperService {
  private readonly base_url: string = environment.base_url;

  constructor(private http: HttpClient) { }

  post({ endpoint, data }: { endpoint: string; data: any }): Promise<any> {
    return this.http.post(`${this.base_url}${endpoint}`, data).toPromise();
  }
}
```

Comme nous ne possédions pas de dossier `environments`, nous l'avons généré avec la commande :

```bash
ng generate environments
```

Ainsi, `environment.prod.ts` et `environment.ts` sont créés dans `src`.
À l'intérieur se trouve la variable `base_url`.

Une fois l'api en place, nous avons modifié `login()` afin de faire une requête `POST` sur le backend :

```typescript
  login(): void {
    const username: string = (document.getElementById('username') as HTMLInputElement).value;
    const password: string = (document.getElementById('password') as HTMLInputElement).value;
    console.log(username, password); 
    + this.api.post({endpoint: '/auth/login', data: { username, password }}).then(response => console.log(response));
  }
```

Enfin, nous avons saisi `username = 1` et `password = password` à l'adresse [http://localhost:4200](http://localhost:4200) et nous avons obtenu cette réponse :

![](/fr-administration-front/assets/token.png)

## **Exercice 3 : Barre de navigation et déconnexion**

### **Création du composant nav**
Nous générons le composant nav qui représente la barre de navigation , en utilisant la commande Angular CLI : 
```bash
ng generate component nav
```


Cette commande nous crée les fichiers suivants dans notre projet :

- **src/app/nav/nav.component.ts** : Le fichier TypeScript pour la logique du composant.
- **src/app/nav/nav.component.html** : Le fichier HTML pour le template.
- **src/app/nav/nav.component.scss** : Le fichier CSS pour le style.
- **src/app/nav/nav.component.spec.ts** : Le fichier pour les tests unitaires.

et nous met à jour notre fichier **src/app/app.module.ts** . 

Nous incluons le NavComponent au niveau de **users-list.components.html** : 
```bash
<app-nav></app-nav>
```

### **Création du bouton logout** 
Nous ajoutons du code HTML dans le fichier **src/app/nav/nav.component.html** de manière à afficher le bouton **Logout**. 

#### **Logique derrière le click**
Nous implémentons la méthode logout() dans **nav.component.ts** et nous nous assurons de supprimer les informations stockées dans le **localstorage** du navigateur et de rediriger l'utilisateur sur la page de login.

#### **Design Nav barre**
Pour le design de la nav barre, nous avons utilisé la classe navbar de Bootstrap 5, pour la qualité des styles responsive. Grâce à navbar-expand-lg, la barre s'adapte aux écrans de différentes tailles.

#### **installation Bootstrap**
Nous avons installé Bootstrap avec cette commande : 
```bash
npm install bootstrap
```
Puis nous avons rajouté ceci dans notre fichier **angular.json**: 
```bash
"styles": [
  "src/styles.css",
  "node_modules/bootstrap/dist/css/bootstrap.min.css"
],
"scripts": [
  "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
]
```
Dans le **head** du **index.html**, on n'oublie pas de mettre : 
```bash
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
```

Pour le menu déroulant **Profile**, nous avons eu recours à un icône profile, que nous sommes allées trouver sur FontAwesome. Pour cela, nous avons installé cette commande : 
```bash
npm install @fortawesome/fontawesome-free
```

Puis nous sommes allées configurer notre fichier **angular.json**: 
```bash
"styles": [
    "@angular/material/prebuilt-themes/rose-red.css",
    "src/styles.scss",
    "node_modules/@fortawesome/fontawesome-free/css/all.min.css"
    ],
```

Avant de rajouter ceci au **head** de **index.html** :
```bash
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
```

- Liens de navigation : Les liens Users et Associations sont placés dans une liste avec les classes nav-link et nav-item pour un design cohérent.


## **Exercice 4 **
### **Accés au profil utilisateur et mise à jour des informations (changement de nom et de mot de passe).**
Nous commençons par générer un nouveau composant **profile** : 
```bash
ng generate component profile
```

Nous rajoutons à notre fichier **app-routing.module.ts** la route : 
```bash
{ path: 'profile', component: ProfileComponent, canActivate: [authGuard] }
```

Nous développons ensuite **profile.component.ts** dans lequel nous récupérons les données de l'utilisateur. 

Nous privilégions : 
```bash
loadUserProfile(): void {
  const userId = this.tokenStorageService.getUserId();
}
```

car la méthode : 
```bash
loadUserProfile(): void {
  const id: string = (document.getElementById('id') as HTMLInputElement).value;
}
```
est utile si l'ID utilisateur est spécifiquement saisi par l'utilisateur ou sélectionné dans une liste déroulante, et n'est pas stocké dans un token JWT.

Encore une fois, nous utilisons l'ApiHelperService pour récupérer les données du profil utilisateur qu'on affiche dans le **profile.component.html**

Nous rajoutons aussi la méthode **getUserId()** au **TokenStorageService**

Nous créons aussi le composant **modifier-profile** afin de pouvoir gérer le formulaire de modification des données personnelles de l'utilisateur. 


### **Accéder à la fiche d'un utilisateur (information personnelle et la liste des associations dont il est au moins membre).**
Nous avons commencé par rajouter une colonne dans le tableau de **users**, dans laquelle nous avons mis un icône pour chaque ligne (pour chaque user), si on clique dessus, nous nous retrouvons dirigé vers la page du profile de l'utilsateur en question (l'utilisateur de cette ligne là).

Nous avons ensuite créee un component **user-profile** et la route **{ path: 'profile/:id', component: UserProfileComponent }** dans notre **app-routing.component.ts**. 
