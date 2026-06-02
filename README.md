# ohif-dental

## Developer Tools
- VSCode
- Git
- Node
- Yarn
- Bun

## Generated from
1. Clone [OHIF](https://github.com/OHIF/Viewers)

2. Create new mode via CLI (NOTE: use external repository or folder)
```
yarn run cli create-mode
```

3. Link to new mode to OHIF
```
yarn run cli link-mode <path to new mode>
```

Unlink the new mode to OHIF
```
yarn run cli unlink-mode ohif-dental
```

Restart yarn lock
```
yarn install --force
```

## Usage

```
yarn start
```

URL
http://localhost:3000/

## Description
OHIF Dental Mode/Workflow
 
## Author 
John Juezan 
## License 
MIT