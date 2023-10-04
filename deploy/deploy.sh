#!/bin/sh
PROJECT="${PWD##*/}"
echo "Deploying ${PROJECT} into ${ENV}"
case $ENV in
    "production")
        SERVER=desarrollo@192.168.222.3;
        DEST="/disco/services/sigo-configuraciones/services/${PROJECT}";
    ;;
    "testing")
        SERVER=desarrollo@172.17.21.5;
        DEST="/data/services/public/sigo-configuraciones/services/${PROJECT}";
    ;;
    *)
        echo "Can't deploy. ${ENV} is an invalid environment"
        exit 1
    ;;
esac
yarn build
rsync -avrmR -e ssh --delete --exclude='node_modules' --exclude='infra' --exclude='.github' * $SERVER:$DEST
ssh $SERVER "cd ${DEST} && docker-compose up -d --build"
